-- RF15: atualização da família com trilha de alterações e inativação só pela Coordenação.

begin;
create extension if not exists pgtap with schema extensions;
select plan(15);

insert into auth.users (id, aud, role, email) values
  ('cccccccc-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord15@teste.local'),
  ('cccccccc-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol15@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('cccccccc-0000-0000-0000-000000000001', 'Coordenação RF15', 'coordenacao'),
  ('cccccccc-0000-0000-0000-000000000002', 'Voluntária RF15', 'voluntario');

insert into public.familias (id, nome_responsavel, telefone, logradouro, cidade, criado_por) values
  ('cccccccc-1111-0000-0000-000000000001', 'Maria Teste', '61999990000', 'Quadra 1', 'Itapoã', 'cccccccc-0000-0000-0000-000000000001'),
  ('cccccccc-1111-0000-0000-000000000002', 'Joana Teste', '61999991111', 'Quadra 2', 'Itapoã', 'cccccccc-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, familia_id, criado_por) values
  ('cccccccc-4444-0000-0000-000000000001', 'Filho Teste', '2015-01-01', 'cccccccc-1111-0000-0000-000000000001', 'cccccccc-0000-0000-0000-000000000001'),
  ('cccccccc-4444-0000-0000-000000000002', 'Outro Teste', '1990-01-01', null, 'cccccccc-0000-0000-0000-000000000001');

set local role anon;
select is((select count(*) from public.familias_alteracoes), 0::bigint, 'visitante não lê a trilha de alterações (CA-RF15-06)');
do $$
begin
  update public.familias set telefone = '0' where id = 'cccccccc-1111-0000-0000-000000000001';
exception when insufficient_privilege then null;
end
$$;
reset role;
select is((select telefone from public.familias where id = 'cccccccc-1111-0000-0000-000000000001'), '61999990000', 'visitante não altera cadastro (CA-RF15-05)');

set local role authenticated;
set local request.jwt.claims = '{"sub":"cccccccc-0000-0000-0000-000000000002","role":"authenticated"}';

select lives_ok(
  $$update public.familias set telefone = '61988887777', numero_moradores = 4
    where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  'voluntário atualiza os dados da família (CA-RF15-01)'
);

select results_eq(
  $$select campo, valor_anterior, valor_novo, autor_id from public.familias_alteracoes
    where familia_id = 'cccccccc-1111-0000-0000-000000000001' order by campo$$,
  $$values ('numero_moradores', null::text, '4'::text, 'cccccccc-0000-0000-0000-000000000002'::uuid),
           ('telefone', '61999990000', '61988887777', 'cccccccc-0000-0000-0000-000000000002'::uuid)$$,
  'a alteração guarda autor, campo, valor anterior e valor novo (CA-RF15-06)'
);

select throws_ok(
  $$update public.familias set telefone = ' ' where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  '23514', null,
  'alteração sem telefone é recusada (CA-RF15-02)'
);

select throws_ok(
  $$update public.familias set logradouro = '' where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  '23514', null,
  'alteração sem endereço é recusada (CA-RF15-02)'
);

select throws_ok(
  $$update public.familias set situacao = 'inativa' where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  '42501', 'só a coordenação inativa famílias',
  'voluntário não inativa família (CA-RF15-05)'
);

set local request.jwt.claims = '{"sub":"cccccccc-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$update public.familias set situacao = 'inativa' where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  'coordenação inativa família (CA-RF15-03)'
);

select results_eq(
  $$select situacao, inativada_por from public.familias where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  $$values ('inativa'::text, 'cccccccc-0000-0000-0000-000000000001'::uuid)$$,
  'o cadastro indica a inativação e quem a fez (CA-RF15-03)'
);

select is(
  (select familia_id from public.participantes where id = 'cccccccc-4444-0000-0000-000000000001'),
  'cccccccc-1111-0000-0000-000000000001'::uuid,
  'o vínculo dos participantes é preservado no histórico (CA-RF15-04)'
);

select is(
  (select situacao from public.participantes where id = 'cccccccc-4444-0000-0000-000000000001'),
  'ativo',
  'os participantes vinculados continuam ativos'
);

select throws_ok(
  $$update public.familias set telefone = '61900000000' where id = 'cccccccc-1111-0000-0000-000000000001'$$,
  'P0001', 'família inativa não pode ser alterada',
  'cadastro inativo não é mais alterado'
);

select throws_ok(
  $$update public.participantes set familia_id = 'cccccccc-1111-0000-0000-000000000001' where id = 'cccccccc-4444-0000-0000-000000000002'$$,
  'P0001', 'família inativa não recebe novos vínculos',
  'família inativa não recebe novos participantes'
);

select lives_ok(
  $$update public.participantes set responsavel_legal = 'Maria Teste' where id = 'cccccccc-4444-0000-0000-000000000001'$$,
  'o participante já vinculado continua podendo ser atualizado'
);

select is(
  (select situacao from public.familias where id = 'cccccccc-1111-0000-0000-000000000002'),
  'ativa',
  'a inativação não afeta outras famílias'
);

select * from finish();
rollback;
