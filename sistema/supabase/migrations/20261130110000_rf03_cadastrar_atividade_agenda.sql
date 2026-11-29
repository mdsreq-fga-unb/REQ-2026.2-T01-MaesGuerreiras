
-- RF03: Cadastro de atividades na agenda
-- RF05: Consulta pública da agenda

create table public.atividades (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  tipo text not null,
  data date not null,
  horario text not null,
  local text not null,
  publico text not null,
  criado_por uuid not null references public.perfis (id),
  criado_em timestamptz not null default now(),

  constraint atividade_titulo check (length(trim(titulo)) > 0),
  constraint atividade_tipo check (length(trim(tipo)) > 0),
  constraint atividade_horario check (length(trim(horario)) > 0),
  constraint atividade_local check (length(trim(local)) > 0),
  constraint atividade_publico check (length(trim(publico)) > 0)
);

-- Índice para apoiar os filtros públicos por período e tipo.
create index atividades_data_tipo_idx
  on public.atividades (data, tipo);

alter table public.atividades enable row level security;

-- RF05: qualquer visitante pode consultar as atividades divulgadas.
create policy "publico consulta atividades"
  on public.atividades for select
  to anon, authenticated
  using (true);

-- RF03: somente a Coordenação pode cadastrar atividades.
create policy "coordenacao cadastra atividades"
  on public.atividades for insert
  to authenticated
  with check (
    (select public.eh_coordenacao())
    and criado_por = (select auth.uid())
  );
