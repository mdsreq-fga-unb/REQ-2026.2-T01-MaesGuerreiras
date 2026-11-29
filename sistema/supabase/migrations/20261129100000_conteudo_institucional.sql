
-- RF01: Conteúdo institucional público da Associação Mães Guerreiras.

create table public.conteudo_institucional (
  id uuid primary key default gen_random_uuid(),
  historico text not null,
  missao text not null,
  endereco text not null,
  contatos jsonb not null default '[]'::jsonb,
  atualizado_em timestamptz not null default now(),
  atualizado_por uuid not null references auth.users (id),
  constraint conteudo_institucional_registro_unico check (id is not null),
  constraint conteudo_institucional_contatos_array check (
    jsonb_typeof(contatos) = 'array'
  )
);

-- Apenas um registro institucional para toda a associação.
create unique index conteudo_institucional_registro_unico
  on public.conteudo_institucional ((true));

alter table public.conteudo_institucional enable row level security;

-- Visitantes podem consultar o conteúdo publicado sem autenticação.
create policy "publico consulta conteudo institucional"
  on public.conteudo_institucional
  for select
  to anon, authenticated
  using (true);

-- Somente a Coordenação pode publicar.
create policy "coordenacao publica conteudo institucional"
  on public.conteudo_institucional
  for insert
  to authenticated
  with check (
    (select public.eh_coordenacao())
    and atualizado_por = (select auth.uid())
  );

-- Somente a Coordenação pode atualizar.
create policy "coordenacao atualiza conteudo institucional"
  on public.conteudo_institucional
  for update
  to authenticated
  using ((select public.eh_coordenacao()))
  with check (
    (select public.eh_coordenacao())
    and atualizado_por = (select auth.uid())
  );
