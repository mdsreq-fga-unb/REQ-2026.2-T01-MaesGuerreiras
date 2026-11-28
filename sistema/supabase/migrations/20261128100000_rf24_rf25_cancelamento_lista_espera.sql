-- RF24 (cancelamento com motivo, RN13), RF25 (lista de espera, RN14) e RF26 (consulta).

alter table public.inscricoes drop constraint inscricao_unica_turma_participante;

create unique index inscricao_ativa_unica
  on public.inscricoes (turma_id, participante_id)
  where situacao = 'ativa';

alter table public.inscricoes
  add column motivo_detalhe text,
  add column cancelada_por uuid references public.perfis (id),
  add column cancelada_em timestamptz,
  add constraint inscricao_motivo_valido check (
    motivo_cancelamento is null
    or motivo_cancelamento in ('desistencia', 'mudanca_endereco', 'conflito_horario', 'desligamento', 'outro')
  ),
  add constraint inscricao_cancelamento_coerente check (
    (situacao = 'ativa' and motivo_cancelamento is null and motivo_detalhe is null and cancelada_em is null and cancelada_por is null)
    or (
      situacao = 'cancelada'
      and motivo_cancelamento is not null
      and cancelada_em is not null
      and cancelada_por is not null
      and (motivo_cancelamento <> 'outro' or length(btrim(coalesce(motivo_detalhe, ''))) > 0)
    )
  );

create table public.lista_espera (
  id uuid primary key default gen_random_uuid(),
  ordem bigint generated always as identity,
  turma_id uuid not null references public.turmas (id) on delete cascade,
  participante_id uuid not null references public.participantes (id) on delete cascade,
  situacao text not null default 'aguardando',
  registrado_por uuid not null references public.perfis (id),
  registrado_em timestamptz not null default now(),
  encerrado_por uuid references public.perfis (id),
  encerrado_em timestamptz,
  constraint lista_espera_situacao check (situacao in ('aguardando', 'inscrito', 'retirado')),
  constraint lista_espera_encerramento check (
    (situacao = 'aguardando' and encerrado_em is null and encerrado_por is null)
    or (situacao <> 'aguardando' and encerrado_em is not null and encerrado_por is not null)
  )
);

create unique index lista_espera_aguardando_unica
  on public.lista_espera (turma_id, participante_id)
  where situacao = 'aguardando';

create index lista_espera_turma_ordem_idx on public.lista_espera (turma_id, ordem);

alter table public.lista_espera enable row level security;

create policy "autenticado le lista de espera"
  on public.lista_espera for select
  to authenticated
  using ((select public.tem_perfil()));

create policy "autenticado registra lista de espera"
  on public.lista_espera for insert
  to authenticated
  with check ((select public.tem_perfil()) and registrado_por = (select auth.uid()));

create policy "autenticado encerra lista de espera"
  on public.lista_espera for update
  to authenticated
  using ((select public.tem_perfil()))
  with check ((select public.tem_perfil()));

create or replace function public.validar_inscricao_turma()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_situacao text;
  v_vagas integer;
  v_ocupadas integer;
  v_primeiro uuid;
begin
  if new.situacao <> 'ativa' then
    return new;
  end if;

  select situacao into v_situacao
  from public.participantes
  where id = new.participante_id;

  if v_situacao is distinct from 'ativo' then
    raise exception 'participante inativo não pode ser inscrito' using errcode = 'P0001';
  end if;

  select vagas into v_vagas
  from public.turmas
  where id = new.turma_id
  for update;

  if v_vagas is null then
    raise exception 'turma não encontrada' using errcode = 'P0001';
  end if;

  select count(*) into v_ocupadas
  from public.inscricoes
  where turma_id = new.turma_id
    and situacao = 'ativa'
    and id is distinct from new.id;

  if v_ocupadas >= v_vagas then
    raise exception 'turma cheia' using errcode = 'P0001';
  end if;

  select participante_id into v_primeiro
  from public.lista_espera
  where turma_id = new.turma_id and situacao = 'aguardando'
  order by ordem
  limit 1;

  if v_primeiro is not null then
    if not public.eh_coordenacao() then
      raise exception 'lista de espera: só a coordenação confirma a inscrição' using errcode = 'P0001';
    end if;
    if v_primeiro <> new.participante_id then
      raise exception 'lista de espera: a vaga é do primeiro da fila' using errcode = 'P0001';
    end if;
  end if;

  return new;
end;
$$;

create function public.proteger_inscricao_cancelada()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.situacao = 'cancelada' then
    raise exception 'inscrição cancelada não pode ser alterada' using errcode = 'P0001';
  end if;
  if new.turma_id <> old.turma_id or new.participante_id <> old.participante_id or new.criado_por <> old.criado_por then
    raise exception 'a identificação da inscrição não pode ser alterada' using errcode = 'P0001';
  end if;
  if new.situacao = 'cancelada' and new.cancelada_por is distinct from (select auth.uid()) then
    raise exception 'o cancelamento deve ser registrado por quem o realiza' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger inscricoes_proteger_cancelada
  before update on public.inscricoes
  for each row
  execute function public.proteger_inscricao_cancelada();

create function public.encerrar_espera_ao_inscrever()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.lista_espera
  set situacao = 'inscrito', encerrado_por = new.criado_por, encerrado_em = now()
  where turma_id = new.turma_id
    and participante_id = new.participante_id
    and situacao = 'aguardando';
  return new;
end;
$$;

create trigger inscricoes_encerrar_espera
  after insert on public.inscricoes
  for each row
  execute function public.encerrar_espera_ao_inscrever();

create function public.validar_lista_espera()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_situacao text;
  v_vagas integer;
  v_ocupadas integer;
begin
  if tg_op = 'UPDATE' then
    if old.situacao <> 'aguardando' then
      raise exception 'registro da lista de espera já encerrado' using errcode = 'P0001';
    end if;
    if new.turma_id <> old.turma_id or new.participante_id <> old.participante_id
       or new.ordem <> old.ordem or new.registrado_em <> old.registrado_em or new.registrado_por <> old.registrado_por then
      raise exception 'a ordem e a identificação da lista de espera não podem ser alteradas' using errcode = 'P0001';
    end if;
    if new.encerrado_por is distinct from (select auth.uid()) then
      raise exception 'o encerramento deve ser registrado por quem o realiza' using errcode = '42501';
    end if;
    if new.situacao = 'inscrito' and not exists (
      select 1 from public.inscricoes
      where turma_id = new.turma_id and participante_id = new.participante_id and situacao = 'ativa'
    ) then
      raise exception 'lista de espera: inscrição não encontrada' using errcode = 'P0001';
    end if;
    return new;
  end if;

  select situacao into v_situacao
  from public.participantes
  where id = new.participante_id;

  if v_situacao is distinct from 'ativo' then
    raise exception 'participante inativo não entra na lista de espera' using errcode = 'P0001';
  end if;

  select vagas into v_vagas
  from public.turmas
  where id = new.turma_id
  for update;

  if v_vagas is null then
    raise exception 'turma não encontrada' using errcode = 'P0001';
  end if;

  if exists (
    select 1 from public.inscricoes
    where turma_id = new.turma_id and participante_id = new.participante_id and situacao = 'ativa'
  ) then
    raise exception 'lista de espera: participante já inscrito na turma' using errcode = 'P0001';
  end if;

  select count(*) into v_ocupadas
  from public.inscricoes
  where turma_id = new.turma_id and situacao = 'ativa';

  if v_ocupadas < v_vagas and not exists (
    select 1 from public.lista_espera
    where turma_id = new.turma_id and situacao = 'aguardando'
  ) then
    raise exception 'lista de espera: a turma tem vaga' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

create trigger lista_espera_validar
  before insert or update on public.lista_espera
  for each row
  execute function public.validar_lista_espera();
