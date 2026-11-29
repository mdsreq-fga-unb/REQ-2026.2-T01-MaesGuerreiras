-- RF21: atualização de turma só pela Coordenação, sem vagas abaixo dos inscritos.

begin;
create extension if not exists pgtap with schema extensions;
select plan(8);

insert into auth.users (id, aud, role, email) values
  ('bbbbbbbb-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord21@teste.local'),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol21@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('bbbbbbbb-0000-0000-0000-000000000001', 'Coordenação RF21', 'coordenacao'),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'Voluntária RF21', 'voluntario');

insert into public.turmas (id, atividade, data_inicio, data_termino, dias_semana, horario, vagas, criado_por) values
  ('bbbbbbbb-3333-0000-0000-000000000001', 'Crochê', current_date, current_date + 30, array['terca'], '14:00', 3, 'bbbbbbbb-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, criado_por) values
  ('bbbbbbbb-4444-0000-0000-000000000001', 'Ana Teste', '2000-01-01', 'bbbbbbbb-0000-0000-0000-000000000001'),
  ('bbbbbbbb-4444-0000-0000-000000000002', 'Bia Teste', '2000-01-01', 'bbbbbbbb-0000-0000-0000-000000000001');

insert into public.inscricoes (turma_id, participante_id, criado_por) values
  ('bbbbbbbb-3333-0000-0000-000000000001', 'bbbbbbbb-4444-0000-0000-000000000001', 'bbbbbbbb-0000-0000-0000-000000000001'),
  ('bbbbbbbb-3333-0000-0000-000000000001', 'bbbbbbbb-4444-0000-0000-000000000002', 'bbbbbbbb-0000-0000-0000-000000000001');

set local role authenticated;
set local request.jwt.claims = '{"sub":"bbbbbbbb-0000-0000-0000-000000000002","role":"authenticated"}';

update public.turmas set vagas = 10 where id = 'bbbbbbbb-3333-0000-0000-000000000001';
reset role;
select is((select vagas from public.turmas where id = 'bbbbbbbb-3333-0000-0000-000000000001'), 3, 'voluntário não atualiza turma (CA-RF21-06)');

set local role authenticated;
set local request.jwt.claims = '{"sub":"bbbbbbbb-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$update public.turmas set data_termino = current_date + 60, dias_semana = array['terca', 'quinta'], vagas = 5
    where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  'coordenação altera período, dias e vagas (CA-RF21-01)'
);

select throws_ok(
  $$update public.turmas set data_termino = data_inicio where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  '23514', null,
  'término igual ao início é recusado (CA-RF21-02 / RN09)'
);

select throws_ok(
  $$update public.turmas set vagas = 1 where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  'P0001', 'vagas abaixo dos inscritos: 2',
  'vagas abaixo dos inscritos são recusadas, com o total (CA-RF21-03 / RN10)'
);

select lives_ok(
  $$update public.turmas set vagas = 2 where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  'vagas podem cair até o número de inscritos (CA-RF21-04)'
);

select is(
  (select count(*) from public.inscricoes where turma_id = 'bbbbbbbb-3333-0000-0000-000000000001' and situacao = 'ativa'),
  2::bigint,
  'a redução não cancela inscrições (CA-RF21-04)'
);

select throws_ok(
  $$update public.turmas set criado_por = 'bbbbbbbb-0000-0000-0000-000000000002' where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  'P0001', 'a identificação da turma não pode ser alterada',
  'a autoria da turma é preservada'
);

select results_eq(
  $$select data_termino, dias_semana, vagas from public.turmas where id = 'bbbbbbbb-3333-0000-0000-000000000001'$$,
  $$values (current_date + 60, array['terca', 'quinta'], 2)$$,
  'as alterações salvas aparecem na consulta (CA-RF21-01)'
);

select * from finish();
rollback;
