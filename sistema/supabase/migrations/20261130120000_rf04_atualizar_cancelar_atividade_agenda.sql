-- RF04: Atualização e cancelamento de atividades na agenda

alter table public.atividades
  add column cancelada_em timestamptz,
  add column cancelada_por uuid references public.perfis (id);

alter table public.atividades
  add constraint atividade_cancelamento_coerente
  check (
    (cancelada_em is null and cancelada_por is null)
    or
    (cancelada_em is not null and cancelada_por is not null)
  );

-- Visitantes e usuários autenticados consultam apenas atividades ativas.
drop policy if exists "publico consulta atividades"
  on public.atividades;

create policy "publico consulta atividades"
  on public.atividades for select
  to anon, authenticated
  using (cancelada_em is null);

-- A Coordenação pode consultar todas as atividades, inclusive canceladas.
create policy "coordenacao consulta todas atividades"
  on public.atividades for select
  to authenticated
  using ((select public.eh_coordenacao()));

-- Somente a Coordenação pode atualizar atividades.
create policy "coordenacao atualiza atividades"
  on public.atividades for update
  to authenticated
  using ((select public.eh_coordenacao()))
  with check ((select public.eh_coordenacao()));
