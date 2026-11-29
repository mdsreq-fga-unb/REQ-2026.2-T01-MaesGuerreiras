-- RF13: lista pública de itens necessários, mantida pela Coordenação (RN03).

create table public.itens_necessarios (
  id uuid primary key default gen_random_uuid(),
  categoria_id uuid not null references public.categorias_item (id),
  quantidade numeric(12, 3),
  publicado_por uuid not null references public.perfis (id),
  publicado_em timestamptz not null default now(),
  removido_por uuid references public.perfis (id),
  removido_em timestamptz,
  constraint item_necessario_quantidade check (quantidade is null or quantidade > 0),
  constraint item_necessario_remocao check (
    (removido_em is null and removido_por is null)
    or (removido_em is not null and removido_por is not null)
  )
);

create unique index itens_necessarios_categoria_publicada
  on public.itens_necessarios (categoria_id)
  where removido_em is null;

alter table public.itens_necessarios enable row level security;

create policy "publico consulta itens necessarios"
  on public.itens_necessarios for select
  to anon
  using (removido_em is null);

create policy "equipe consulta itens necessarios"
  on public.itens_necessarios for select
  to authenticated
  using (removido_em is null or (select public.tem_perfil()));

create policy "coordenacao publica itens necessarios"
  on public.itens_necessarios for insert
  to authenticated
  with check ((select public.eh_coordenacao()) and publicado_por = (select auth.uid()) and removido_em is null);

create policy "coordenacao remove itens necessarios"
  on public.itens_necessarios for update
  to authenticated
  using ((select public.eh_coordenacao()))
  with check ((select public.eh_coordenacao()));

create function public.proteger_item_necessario()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.removido_em is not null then
    raise exception 'item já removido da lista' using errcode = 'P0001';
  end if;
  if new.categoria_id <> old.categoria_id or new.quantidade is distinct from old.quantidade
     or new.publicado_por <> old.publicado_por or new.publicado_em <> old.publicado_em then
    raise exception 'o item publicado não pode ser alterado, só removido' using errcode = 'P0001';
  end if;
  if new.removido_por is distinct from (select auth.uid()) then
    raise exception 'a remoção deve ser registrada por quem a realiza' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger itens_necessarios_proteger
  before update on public.itens_necessarios
  for each row
  execute function public.proteger_item_necessario();

grant select on public.categorias_item to anon;

create policy "publico consulta categorias da lista"
  on public.categorias_item for select
  to anon
  using (exists (
    select 1 from public.itens_necessarios i
    where i.categoria_id = categorias_item.id and i.removido_em is null
  ));
