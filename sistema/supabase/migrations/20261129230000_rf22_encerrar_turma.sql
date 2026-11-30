-- RF22: encerrar turma com data e, quando antecipado, motivo (RN11).

alter table public.turmas
  add column encerrada_em date,
  add column motivo_encerramento text,
  add column encerrada_por uuid references public.perfis (id),
  add column encerramento_registrado_em timestamptz,
  add constraint turma_encerramento_coerente check (
    (encerrada_em is null and motivo_encerramento is null and encerrada_por is null and encerramento_registrado_em is null)
    or (
      encerrada_em is not null
      and encerrada_por is not null
      and encerramento_registrado_em is not null
      and encerrada_em >= data_inicio
      and (encerrada_em >= data_termino or length(trim(coalesce(motivo_encerramento, ''))) > 0)
    )
  );

create or replace function public.validar_atualizacao_turma()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_inscritos integer;
begin
  if old.encerrada_em is not null then
    raise exception 'turma encerrada não pode ser alterada' using errcode = 'P0001';
  end if;
  if new.criado_por <> old.criado_por or new.criado_em <> old.criado_em then
    raise exception 'a identificação da turma não pode ser alterada' using errcode = 'P0001';
  end if;

  if new.encerrada_em is not null then
    if new.encerrada_em > (now() at time zone 'America/Sao_Paulo')::date then
      raise exception 'a data de encerramento não pode estar no futuro' using errcode = 'P0001';
    end if;
    new.encerrada_por := (select auth.uid());
    new.encerramento_registrado_em := now();
    new.motivo_encerramento := nullif(trim(new.motivo_encerramento), '');
  end if;

  if new.vagas < old.vagas then
    select count(*) into v_inscritos
    from public.inscricoes
    where turma_id = new.id and situacao = 'ativa';

    if new.vagas < v_inscritos then
      raise exception 'vagas abaixo dos inscritos: %', v_inscritos using errcode = 'P0001';
    end if;
  end if;

  new.atualizado_em := now();
  return new;
end;
$$;

create function public.encerrar_fila_da_turma()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.lista_espera
  set situacao = 'retirado', encerrado_por = new.encerrada_por, encerrado_em = new.encerramento_registrado_em
  where turma_id = new.id and situacao = 'aguardando';
  return new;
end;
$$;

create trigger turmas_encerrar_fila
  after update of encerrada_em on public.turmas
  for each row
  when (old.encerrada_em is null and new.encerrada_em is not null)
  execute function public.encerrar_fila_da_turma();

create function public.bloquear_turma_encerrada()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists (select 1 from public.turmas where id = new.turma_id and encerrada_em is not null) then
    raise exception 'turma encerrada não recebe novos registros' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger inscricoes_bloquear_turma_encerrada
  before insert on public.inscricoes
  for each row
  execute function public.bloquear_turma_encerrada();

create trigger lista_espera_bloquear_turma_encerrada
  before insert on public.lista_espera
  for each row
  execute function public.bloquear_turma_encerrada();

create trigger chamadas_bloquear_turma_encerrada
  before insert on public.chamadas
  for each row
  execute function public.bloquear_turma_encerrada();
