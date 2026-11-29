-- RF17: atualizar e inativar participante (RN05, RN06, RN07, RNF19).

alter table public.participantes
  add column inativado_por uuid references public.perfis (id),
  add column inativado_em timestamptz,
  add constraint participante_inativacao_coerente check (
    (situacao = 'ativo' and inativado_por is null and inativado_em is null)
    or (situacao = 'inativo' and inativado_por is not null and inativado_em is not null)
  ) not valid;

update public.participantes
set inativado_em = atualizado_em, inativado_por = criado_por
where situacao = 'inativo' and inativado_em is null;

alter table public.participantes validate constraint participante_inativacao_coerente;

create table public.participantes_alteracoes (
  id uuid primary key default gen_random_uuid(),
  participante_id uuid not null references public.participantes (id) on delete cascade,
  autor_id uuid not null references public.perfis (id),
  campo text not null,
  valor_anterior text,
  valor_novo text,
  alterado_em timestamptz not null default now()
);

create index participantes_alteracoes_participante_idx
  on public.participantes_alteracoes (participante_id, alterado_em);

alter table public.participantes_alteracoes enable row level security;

create policy "autenticado le alteracoes de participante"
  on public.participantes_alteracoes for select
  to authenticated
  using ((select public.tem_perfil()));

create function public.proteger_e_auditar_participante()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_autor uuid := (select auth.uid());
begin
  if old.situacao = 'inativo' then
    raise exception 'participante inativo não pode ser alterado' using errcode = 'P0001';
  end if;
  if new.criado_por <> old.criado_por or new.data_cadastro <> old.data_cadastro or new.criado_em <> old.criado_em then
    raise exception 'a identificação do cadastro não pode ser alterada' using errcode = 'P0001';
  end if;

  if new.situacao <> old.situacao then
    if not public.eh_coordenacao() then
      raise exception 'só a coordenação inativa participantes' using errcode = '42501';
    end if;
    new.inativado_por := v_autor;
    new.inativado_em := now();
  else
    new.inativado_por := old.inativado_por;
    new.inativado_em := old.inativado_em;
  end if;

  if v_autor is not null then
    insert into public.participantes_alteracoes (participante_id, autor_id, campo, valor_anterior, valor_novo)
    select old.id, v_autor, c.campo, c.anterior, c.novo
    from (values
      ('nome', old.nome, new.nome),
      ('data_nascimento', old.data_nascimento::text, new.data_nascimento::text),
      ('telefone', old.telefone, new.telefone),
      ('observacoes', old.observacoes, new.observacoes),
      ('situacao', old.situacao, new.situacao),
      ('familia_id', old.familia_id::text, new.familia_id::text),
      ('responsavel_legal', old.responsavel_legal, new.responsavel_legal),
      ('motivo_ausencia_responsavel', old.motivo_ausencia_responsavel, new.motivo_ausencia_responsavel),
      ('titular_consentimento_id', old.titular_consentimento_id::text, new.titular_consentimento_id::text)
    ) as c (campo, anterior, novo)
    where c.anterior is distinct from c.novo;
  end if;

  new.atualizado_em := now();
  return new;
end;
$$;

create trigger participantes_proteger_e_auditar
  before update on public.participantes
  for each row
  execute function public.proteger_e_auditar_participante();

create function public.desligar_participante()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.inscricoes i
  set situacao = 'cancelada',
      motivo_cancelamento = 'desligamento',
      cancelada_por = new.inativado_por,
      cancelada_em = new.inativado_em
  from public.turmas t
  where t.id = i.turma_id
    and i.participante_id = new.id
    and i.situacao = 'ativa'
    and t.data_termino >= current_date;

  update public.lista_espera
  set situacao = 'retirado', encerrado_por = new.inativado_por, encerrado_em = new.inativado_em
  where participante_id = new.id and situacao = 'aguardando';

  return new;
end;
$$;

create trigger participantes_desligar_ao_inativar
  after update of situacao on public.participantes
  for each row
  when (old.situacao = 'ativo' and new.situacao = 'inativo')
  execute function public.desligar_participante();
