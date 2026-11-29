-- RF15: atualizar e inativar família (RN04, RN06, RNF19).

alter table public.familias
  add column inativada_por uuid references public.perfis (id),
  add column inativada_em timestamptz,
  add constraint familia_inativacao_coerente check (
    (situacao = 'ativa' and inativada_por is null and inativada_em is null)
    or (situacao = 'inativa' and inativada_por is not null and inativada_em is not null)
  ) not valid;

update public.familias
set inativada_em = atualizado_em, inativada_por = criado_por
where situacao = 'inativa' and inativada_em is null;

alter table public.familias validate constraint familia_inativacao_coerente;

create table public.familias_alteracoes (
  id uuid primary key default gen_random_uuid(),
  familia_id uuid not null references public.familias (id) on delete cascade,
  autor_id uuid not null references public.perfis (id),
  campo text not null,
  valor_anterior text,
  valor_novo text,
  alterado_em timestamptz not null default now()
);

create index familias_alteracoes_familia_idx
  on public.familias_alteracoes (familia_id, alterado_em);

alter table public.familias_alteracoes enable row level security;

create policy "autenticado le alteracoes de familia"
  on public.familias_alteracoes for select
  to authenticated
  using ((select public.tem_perfil()));

create function public.proteger_e_auditar_familia()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_autor uuid := (select auth.uid());
begin
  if old.situacao = 'inativa' then
    raise exception 'família inativa não pode ser alterada' using errcode = 'P0001';
  end if;
  if new.criado_por <> old.criado_por or new.data_cadastro <> old.data_cadastro or new.criado_em <> old.criado_em then
    raise exception 'a identificação do cadastro não pode ser alterada' using errcode = 'P0001';
  end if;

  if new.situacao <> old.situacao then
    if not public.eh_coordenacao() then
      raise exception 'só a coordenação inativa famílias' using errcode = '42501';
    end if;
    new.inativada_por := v_autor;
    new.inativada_em := now();
  else
    new.inativada_por := old.inativada_por;
    new.inativada_em := old.inativada_em;
  end if;

  if v_autor is not null then
    insert into public.familias_alteracoes (familia_id, autor_id, campo, valor_anterior, valor_novo)
    select old.id, v_autor, c.campo, c.anterior, c.novo
    from (values
      ('nome_responsavel', old.nome_responsavel, new.nome_responsavel),
      ('telefone', old.telefone, new.telefone),
      ('logradouro', old.logradouro, new.logradouro),
      ('complemento', old.complemento, new.complemento),
      ('cidade', old.cidade, new.cidade),
      ('numero_moradores', old.numero_moradores::text, new.numero_moradores::text),
      ('observacoes', old.observacoes, new.observacoes),
      ('situacao', old.situacao, new.situacao),
      ('titular_consentimento_id', old.titular_consentimento_id::text, new.titular_consentimento_id::text)
    ) as c (campo, anterior, novo)
    where c.anterior is distinct from c.novo;
  end if;

  new.atualizado_em := now();
  return new;
end;
$$;

create trigger familias_proteger_e_auditar
  before update on public.familias
  for each row
  execute function public.proteger_e_auditar_familia();

create function public.validar_familia_do_participante()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.familia_id is not null
     and (tg_op = 'INSERT' or new.familia_id is distinct from old.familia_id)
     and exists (select 1 from public.familias where id = new.familia_id and situacao = 'inativa') then
    raise exception 'família inativa não recebe novos vínculos' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger participantes_validar_familia
  before insert or update of familia_id on public.participantes
  for each row
  execute function public.validar_familia_do_participante();
