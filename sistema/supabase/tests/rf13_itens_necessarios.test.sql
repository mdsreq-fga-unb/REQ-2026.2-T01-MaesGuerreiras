-- RF13: lista pública de itens necessários, mantida manualmente pela Coordenação (RN03).

begin;
create extension if not exists pgtap with schema extensions;
select plan(10);

insert into auth.users (id, aud, role, email) values
  ('99999999-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord13@teste.local'),
  ('99999999-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol13@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('99999999-0000-0000-0000-000000000001', 'Coordenação RF13', 'coordenacao'),
  ('99999999-0000-0000-0000-000000000002', 'Voluntária RF13', 'voluntario');

insert into public.categorias_item (id, nome, unidade, criado_por) values
  ('99999999-2222-0000-0000-000000000001', 'Leite em pó RF13', 'unidade', '99999999-0000-0000-0000-000000000001'),
  ('99999999-2222-0000-0000-000000000002', 'Fralda RF13', 'pacote', '99999999-0000-0000-0000-000000000001');

set local role authenticated;
set local request.jwt.claims = '{"sub":"99999999-0000-0000-0000-000000000002","role":"authenticated"}';

select throws_ok(
  $$insert into public.itens_necessarios (categoria_id, publicado_por)
    values ('99999999-2222-0000-0000-000000000001', '99999999-0000-0000-0000-000000000002')$$,
  '42501', null,
  'voluntário não inclui item na lista (CA-RF13-05)'
);

set local request.jwt.claims = '{"sub":"99999999-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$insert into public.itens_necessarios (id, categoria_id, publicado_por)
    values ('99999999-7777-0000-0000-000000000001', '99999999-2222-0000-0000-000000000001', '99999999-0000-0000-0000-000000000001')$$,
  'coordenação inclui item sem quantidade (CA-RF13-01, CA-RF13-02)'
);

select lives_ok(
  $$insert into public.itens_necessarios (id, categoria_id, quantidade, publicado_por)
    values ('99999999-7777-0000-0000-000000000002', '99999999-2222-0000-0000-000000000002', 20, '99999999-0000-0000-0000-000000000001')$$,
  'coordenação inclui item com quantidade desejada (CA-RF13-01)'
);

select throws_ok(
  $$insert into public.itens_necessarios (categoria_id, publicado_por)
    values ('99999999-2222-0000-0000-000000000001', '99999999-0000-0000-0000-000000000001')$$,
  '23505', null,
  'a mesma categoria não aparece duas vezes na lista'
);

reset role;
set local role anon;
select is(
  (select count(*) from public.itens_necessarios where id::text like '99999999-7777-%'),
  2::bigint,
  'a lista é consultada sem autenticação (CA-RF13-04)'
);
select is(
  (select nome from public.categorias_item where id = '99999999-2222-0000-0000-000000000002'),
  'Fralda RF13',
  'o visitante vê o nome da categoria publicada'
);

reset role;
set local role authenticated;
set local request.jwt.claims = '{"sub":"99999999-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$update public.itens_necessarios set removido_por = '99999999-0000-0000-0000-000000000001', removido_em = now()
    where id = '99999999-7777-0000-0000-000000000001'$$,
  'coordenação remove item da lista (CA-RF13-03)'
);

select throws_ok(
  $$update public.itens_necessarios set quantidade = 5 where id = '99999999-7777-0000-0000-000000000002'$$,
  'P0001', 'o item publicado não pode ser alterado, só removido',
  'o item publicado não é editado'
);

reset role;
set local role anon;
select is(
  (select count(*) from public.itens_necessarios where id::text like '99999999-7777-%'),
  1::bigint,
  'o item removido deixa de aparecer na lista pública (CA-RF13-03)'
);
select is(
  (select count(*) from public.categorias_item where id = '99999999-2222-0000-0000-000000000001'),
  0::bigint,
  'o visitante não vê categorias fora da lista'
);

select * from finish();
rollback;
