-- RF43: registrar e acompanhar solicitação de exclusão de dados (RNF13).

create table public.solicitacoes_exclusao (
  id uuid primary key default gen_random_uuid(),
  familia_id uuid references public.familias (id) on delete set null,
  participante_id uuid references public.participantes (id) on delete set null,
  titular_nome text not null default '',
  motivo text,
  recebida_em date not null,
  etapa text not null default 'recebida',
  etapa_em date not null default current_date,
  justificativa_negativa text,
  titular_avisado_em date,
  registrada_por uuid not null references public.perfis (id),
  registrada_em timestamptz not null default now(),
  atualizada_em timestamptz not null default now(),
  constraint solicitacao_um_titular check (num_nonnulls(familia_id, participante_id) <= 1),
  constraint solicitacao_etapa check (etapa in ('recebida', 'em_analise', 'atendida', 'negada')),
  constraint solicitacao_negada_com_justificativa check (
    etapa <> 'negada' or length(trim(coalesce(justificativa_negativa, ''))) > 0
  ),
  constraint solicitacao_aviso_na_resposta check (
    titular_avisado_em is null or (etapa in ('atendida', 'negada') and titular_avisado_em >= etapa_em)
  ),
  constraint solicitacao_datas_coerentes check (etapa_em >= recebida_em)
);

create index solicitacoes_exclusao_recebida_idx on public.solicitacoes_exclusao (recebida_em desc);

create table public.solicitacoes_exclusao_etapas (
  id uuid primary key default gen_random_uuid(),
  solicitacao_id uuid not null references public.solicitacoes_exclusao (id) on delete cascade,
  etapa text not null,
  data date not null,
  justificativa text,
  registrada_por uuid not null references public.perfis (id),
  registrada_em timestamptz not null default now()
);

create index solicitacoes_exclusao_etapas_idx
  on public.solicitacoes_exclusao_etapas (solicitacao_id, registrada_em);

alter table public.solicitacoes_exclusao enable row level security;
alter table public.solicitacoes_exclusao_etapas enable row level security;

create policy "coordenacao le solicitacoes de exclusao"
  on public.solicitacoes_exclusao for select
  to authenticated
  using ((select public.eh_coordenacao()));

create policy "coordenacao registra solicitacoes de exclusao"
  on public.solicitacoes_exclusao for insert
  to authenticated
  with check ((select public.eh_coordenacao()) and registrada_por = (select auth.uid()));

create policy "coordenacao acompanha solicitacoes de exclusao"
  on public.solicitacoes_exclusao for update
  to authenticated
  using ((select public.eh_coordenacao()))
  with check ((select public.eh_coordenacao()));

create policy "coordenacao le etapas das solicitacoes"
  on public.solicitacoes_exclusao_etapas for select
  to authenticated
  using ((select public.eh_coordenacao()));

create function public.registrar_solicitacao_exclusao()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  if num_nonnulls(new.familia_id, new.participante_id) <> 1 then
    raise exception 'a solicitação precisa de um titular cadastrado' using errcode = 'P0001';
  end if;
  if new.recebida_em > v_hoje then
    raise exception 'a data de recebimento não pode estar no futuro' using errcode = 'P0001';
  end if;

  if new.familia_id is not null then
    select nome_responsavel into new.titular_nome from public.familias where id = new.familia_id;
  else
    select nome into new.titular_nome from public.participantes where id = new.participante_id;
  end if;

  new.etapa := 'recebida';
  new.etapa_em := new.recebida_em;
  new.justificativa_negativa := null;
  new.titular_avisado_em := null;
  new.motivo := nullif(trim(new.motivo), '');
  new.registrada_em := now();
  new.atualizada_em := now();
  return new;
end;
$$;

create trigger solicitacoes_exclusao_registrar
  before insert on public.solicitacoes_exclusao
  for each row
  execute function public.registrar_solicitacao_exclusao();

create function public.acompanhar_solicitacao_exclusao()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hoje date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  if (new.familia_id is distinct from old.familia_id and new.familia_id is not null)
    or (new.participante_id is distinct from old.participante_id and new.participante_id is not null)
    or new.titular_nome <> old.titular_nome
    or new.recebida_em <> old.recebida_em
    or new.registrada_por <> old.registrada_por
    or new.registrada_em <> old.registrada_em
    or new.motivo is distinct from old.motivo then
    raise exception 'os dados do recebimento não podem ser alterados' using errcode = 'P0001';
  end if;

  if new.etapa <> old.etapa then
    if not (
      (old.etapa = 'recebida' and new.etapa in ('em_analise', 'atendida', 'negada'))
      or (old.etapa = 'em_analise' and new.etapa in ('atendida', 'negada'))
    ) then
      raise exception 'mudança de etapa não permitida' using errcode = 'P0001';
    end if;
    if new.etapa_em < old.etapa_em then
      raise exception 'a data da etapa não pode ser anterior à etapa anterior' using errcode = 'P0001';
    end if;
    if new.etapa_em > v_hoje then
      raise exception 'a data da etapa não pode estar no futuro' using errcode = 'P0001';
    end if;
    if new.etapa <> 'negada' then
      new.justificativa_negativa := null;
    else
      new.justificativa_negativa := trim(new.justificativa_negativa);
    end if;
  else
    if new.etapa_em <> old.etapa_em or new.justificativa_negativa is distinct from old.justificativa_negativa then
      raise exception 'mudança de etapa não permitida' using errcode = 'P0001';
    end if;
  end if;

  if new.titular_avisado_em is distinct from old.titular_avisado_em then
    if old.titular_avisado_em is not null then
      raise exception 'o aviso ao titular já foi registrado' using errcode = 'P0001';
    end if;
    if new.titular_avisado_em > v_hoje then
      raise exception 'a data do aviso não pode estar no futuro' using errcode = 'P0001';
    end if;
  end if;

  new.atualizada_em := now();
  return new;
end;
$$;

create trigger solicitacoes_exclusao_acompanhar
  before update on public.solicitacoes_exclusao
  for each row
  execute function public.acompanhar_solicitacao_exclusao();

create function public.registrar_etapa_solicitacao_exclusao()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' or new.etapa <> old.etapa then
    insert into public.solicitacoes_exclusao_etapas (solicitacao_id, etapa, data, justificativa, registrada_por)
    values (new.id, new.etapa, new.etapa_em, new.justificativa_negativa, coalesce((select auth.uid()), new.registrada_por));
  end if;
  return new;
end;
$$;

create trigger solicitacoes_exclusao_registrar_etapa
  after insert or update of etapa on public.solicitacoes_exclusao
  for each row
  execute function public.registrar_etapa_solicitacao_exclusao();
