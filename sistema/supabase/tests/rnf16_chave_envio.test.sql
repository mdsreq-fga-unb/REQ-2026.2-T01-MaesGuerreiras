begin;
create extension if not exists pgtap with schema extensions;
select plan(5);

insert into auth.users (id, aud, role, email) values
  ('dddddddd-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol16@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('dddddddd-0000-0000-0000-000000000002', 'Voluntária RNF16', 'voluntario');

set local role authenticated;
set local request.jwt.claims = '{"sub":"dddddddd-0000-0000-0000-000000000002","role":"authenticated"}';

select lives_ok(
  $$insert into public.familias (nome_responsavel, telefone, logradouro, cidade, criado_por, chave_envio)
    values ('Família RNF16', '61900001616', 'Rua 16', 'Itapoã', 'dddddddd-0000-0000-0000-000000000002',
            'dddddddd-9999-4000-8000-000000000001')$$,
  'cadastro de família com chave de envio (RNF16)'
);

select throws_ok(
  $$insert into public.familias (nome_responsavel, telefone, logradouro, cidade, criado_por, chave_envio)
    values ('Família RNF16', '61900001616', 'Rua 16', 'Itapoã', 'dddddddd-0000-0000-0000-000000000002',
            'dddddddd-9999-4000-8000-000000000001')$$,
  '23505', null,
  'reenvio da mesma família não duplica (RNF16)'
);

select is(
  (select count(*) from public.familias where chave_envio = 'dddddddd-9999-4000-8000-000000000001'),
  1::bigint,
  'a família reenviada continua com um único registro'
);

select lives_ok(
  $$insert into public.participantes (nome, data_nascimento, criado_por, chave_envio)
    values ('Participante RNF16', '2016-01-16', 'dddddddd-0000-0000-0000-000000000002',
            'dddddddd-9999-4000-8000-000000000002')$$,
  'cadastro de participante com chave de envio (RNF16)'
);

select throws_ok(
  $$insert into public.participantes (nome, data_nascimento, criado_por, chave_envio)
    values ('Participante RNF16', '2016-01-16', 'dddddddd-0000-0000-0000-000000000002',
            'dddddddd-9999-4000-8000-000000000002')$$,
  '23505', null,
  'reenvio do mesmo participante não duplica (RNF16)'
);

select * from finish();
rollback;
