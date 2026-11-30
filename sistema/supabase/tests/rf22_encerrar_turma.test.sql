-- RF22: encerramento com data e motivo quando antecipado; turma encerrada fica só no histórico.

begin;
create extension if not exists pgtap with schema extensions;
select plan(13);

insert into auth.users (id, aud, role, email) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord22@teste.local'),
  ('aaaaaaaa-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol22@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'Coordenação RF22', 'coordenacao'),
  ('aaaaaaaa-0000-0000-0000-000000000002', 'Voluntária RF22', 'voluntario');

insert into public.turmas (id, atividade, data_inicio, data_termino, dias_semana, horario, vagas, criado_por) values
  ('aaaaaaaa-3333-0000-0000-000000000001', 'Crochê', current_date - 30, current_date + 30, array['terca'], '14:00', 1, 'aaaaaaaa-0000-0000-0000-000000000001'),
  ('aaaaaaaa-3333-0000-0000-000000000002', 'Pintura', current_date - 60, current_date - 1, array['quarta'], '10:00', 5, 'aaaaaaaa-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, criado_por) values
  ('aaaaaaaa-4444-0000-0000-000000000001', 'Ana Teste', '2000-01-01', 'aaaaaaaa-0000-0000-0000-000000000001'),
  ('aaaaaaaa-4444-0000-0000-000000000002', 'Bia Teste', '2000-01-01', 'aaaaaaaa-0000-0000-0000-000000000001');

insert into public.inscricoes (id, turma_id, participante_id, criado_por) values
  ('aaaaaaaa-5555-0000-0000-000000000001', 'aaaaaaaa-3333-0000-0000-000000000001', 'aaaaaaaa-4444-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000001');

insert into public.lista_espera (id, turma_id, participante_id, registrado_por) values
  ('aaaaaaaa-6666-0000-0000-000000000001', 'aaaaaaaa-3333-0000-0000-000000000001', 'aaaaaaaa-4444-0000-0000-000000000002', 'aaaaaaaa-0000-0000-0000-000000000001');

set local role authenticated;
set local request.jwt.claims = '{"sub":"aaaaaaaa-0000-0000-0000-000000000002","role":"authenticated"}';
update public.turmas set encerrada_em = current_date, motivo_encerramento = 'x' where id = 'aaaaaaaa-3333-0000-0000-000000000001';
reset role;
select is((select encerrada_em from public.turmas where id = 'aaaaaaaa-3333-0000-0000-000000000001'), null, 'voluntário não encerra turma (CA-RF22-05)');

set local role authenticated;
set local request.jwt.claims = '{"sub":"aaaaaaaa-0000-0000-0000-000000000001","role":"authenticated"}';

select throws_ok(
  $$update public.turmas set encerrada_em = current_date where id = 'aaaaaaaa-3333-0000-0000-000000000001'$$,
  '23514', null,
  'encerramento antecipado sem motivo é recusado (CA-RF22-03 / RN11)'
);

select throws_ok(
  $$update public.turmas set encerrada_em = current_date + 60, motivo_encerramento = 'x' where id = 'aaaaaaaa-3333-0000-0000-000000000001'$$,
  'P0001', 'a data de encerramento não pode estar no futuro',
  'data de encerramento no futuro é recusada'
);

select lives_ok(
  $$update public.turmas set encerrada_em = current_date - 1, motivo_encerramento = 'A educadora mudou de cidade'
    where id = 'aaaaaaaa-3333-0000-0000-000000000001'$$,
  'coordenação encerra antes do previsto, com motivo (CA-RF22-01, CA-RF22-02)'
);

select results_eq(
  $$select encerrada_em, motivo_encerramento, encerrada_por from public.turmas where id = 'aaaaaaaa-3333-0000-0000-000000000001'$$,
  $$values (current_date - 1, 'A educadora mudou de cidade'::text, 'aaaaaaaa-0000-0000-0000-000000000001'::uuid)$$,
  'o encerramento guarda data, motivo e quem encerrou (CA-RF22-04)'
);

select is(
  (select situacao from public.inscricoes where id = 'aaaaaaaa-5555-0000-0000-000000000001'),
  'ativa',
  'as inscrições ficam no histórico da turma'
);

select is(
  (select situacao from public.lista_espera where id = 'aaaaaaaa-6666-0000-0000-000000000001'),
  'retirado',
  'quem aguardava sai da lista de espera'
);

select throws_ok(
  $$update public.turmas set vagas = 10 where id = 'aaaaaaaa-3333-0000-0000-000000000001'$$,
  'P0001', 'turma encerrada não pode ser alterada',
  'turma encerrada não é alterada nem reaberta'
);

select throws_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('aaaaaaaa-3333-0000-0000-000000000001', 'aaaaaaaa-4444-0000-0000-000000000002', 'aaaaaaaa-0000-0000-0000-000000000001')$$,
  'P0001', 'turma encerrada não recebe novos registros',
  'turma encerrada não recebe inscrição'
);

select throws_ok(
  $$insert into public.lista_espera (turma_id, participante_id, registrado_por)
    values ('aaaaaaaa-3333-0000-0000-000000000001', 'aaaaaaaa-4444-0000-0000-000000000002', 'aaaaaaaa-0000-0000-0000-000000000001')$$,
  'P0001', 'turma encerrada não recebe novos registros',
  'turma encerrada não recebe lista de espera'
);

select throws_ok(
  $$insert into public.chamadas (turma_id, data_encontro, aberta_por)
    values ('aaaaaaaa-3333-0000-0000-000000000001', current_date, 'aaaaaaaa-0000-0000-0000-000000000001')$$,
  'P0001', 'turma encerrada não recebe novos registros',
  'turma encerrada não abre chamada'
);

select lives_ok(
  $$update public.turmas set encerrada_em = data_termino where id = 'aaaaaaaa-3333-0000-0000-000000000002'$$,
  'encerramento na data prevista dispensa motivo (CA-RF22-01)'
);

select is(
  (select motivo_encerramento from public.turmas where id = 'aaaaaaaa-3333-0000-0000-000000000002'),
  null,
  'sem motivo quando não é antecipado'
);

select * from finish();
rollback;
