-- RF24, RF25 e RF26: cancelamento com motivo, lista de espera em ordem e permissões.

begin;
create extension if not exists pgtap with schema extensions;
select plan(22);

insert into auth.users (id, aud, role, email) values
  ('eeeeeeee-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord24@teste.local'),
  ('eeeeeeee-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol24@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('eeeeeeee-0000-0000-0000-000000000001', 'Coordenação S8', 'coordenacao'),
  ('eeeeeeee-0000-0000-0000-000000000002', 'Voluntária S8', 'voluntario');

insert into public.turmas (id, atividade, data_inicio, data_termino, dias_semana, horario, vagas, criado_por) values
  ('eeeeeeee-3333-0000-0000-000000000001', 'Crochê', current_date, current_date + 30, array['terca'], '14:00', 1, 'eeeeeeee-0000-0000-0000-000000000001'),
  ('eeeeeeee-3333-0000-0000-000000000002', 'Capoeira', current_date, current_date + 30, array['sabado'], '09:00', 5, 'eeeeeeee-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, criado_por) values
  ('eeeeeeee-4444-0000-0000-000000000001', 'Ana Teste', '2000-01-01', 'eeeeeeee-0000-0000-0000-000000000001'),
  ('eeeeeeee-4444-0000-0000-000000000002', 'Bia Teste', '2000-01-01', 'eeeeeeee-0000-0000-0000-000000000001'),
  ('eeeeeeee-4444-0000-0000-000000000003', 'Cris Teste', '2000-01-01', 'eeeeeeee-0000-0000-0000-000000000001');

insert into public.inscricoes (id, turma_id, participante_id, criado_por) values
  ('eeeeeeee-5555-0000-0000-000000000001', 'eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000001', 'eeeeeeee-0000-0000-0000-000000000001');

set local role anon;
select is((select count(*) from public.lista_espera), 0::bigint, 'visitante não lê a lista de espera (CA-RF25-06, CA-RF26-05)');
select is((select count(*) from public.inscricoes), 0::bigint, 'visitante não lê inscritos (CA-RF26-05)');

reset role;
set local role authenticated;
set local request.jwt.claims = '{"sub":"eeeeeeee-0000-0000-0000-000000000002","role":"authenticated"}';

select throws_ok(
  $$insert into public.lista_espera (turma_id, participante_id, registrado_por)
    values ('eeeeeeee-3333-0000-0000-000000000002', 'eeeeeeee-4444-0000-0000-000000000002', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  'P0001', 'lista de espera: a turma tem vaga',
  'turma com vaga e sem fila não aceita lista de espera (CA-RF25-01)'
);

select throws_ok(
  $$insert into public.lista_espera (turma_id, participante_id, registrado_por)
    values ('eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000001', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  'P0001', 'lista de espera: participante já inscrito na turma',
  'quem já está inscrito não entra na fila'
);

select lives_ok(
  $$insert into public.lista_espera (id, turma_id, participante_id, registrado_por)
    values ('eeeeeeee-6666-0000-0000-000000000001', 'eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000002', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  'voluntário registra participante na fila de turma cheia (CA-RF25-01)'
);

select lives_ok(
  $$insert into public.lista_espera (id, turma_id, participante_id, registrado_por)
    values ('eeeeeeee-6666-0000-0000-000000000002', 'eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000003', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  'segundo participante entra na fila'
);

select throws_ok(
  $$insert into public.lista_espera (turma_id, participante_id, registrado_por)
    values ('eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000002', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  '23505', null,
  'o mesmo participante não aparece duas vezes na fila'
);

select is(
  (select count(*) from public.inscricoes where participante_id = 'eeeeeeee-4444-0000-0000-000000000002'),
  0::bigint,
  'a fila não cria inscrição (CA-RF25-01)'
);

select results_eq(
  $$select participante_id from public.lista_espera
    where turma_id = 'eeeeeeee-3333-0000-0000-000000000001' and situacao = 'aguardando' order by ordem$$,
  $$values ('eeeeeeee-4444-0000-0000-000000000002'::uuid), ('eeeeeeee-4444-0000-0000-000000000003'::uuid)$$,
  'a fila segue a ordem de registro (CA-RF25-02)'
);

select throws_ok(
  $$update public.inscricoes set situacao = 'cancelada', cancelada_por = 'eeeeeeee-0000-0000-0000-000000000002', cancelada_em = now()
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  '23514', null,
  'cancelamento sem motivo é recusado (CA-RF24-03)'
);

select throws_ok(
  $$update public.inscricoes set situacao = 'cancelada', motivo_cancelamento = 'outro', cancelada_por = 'eeeeeeee-0000-0000-0000-000000000002', cancelada_em = now()
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  '23514', null,
  'motivo "outro" sem explicação é recusado (CA-RF24-03)'
);

select throws_ok(
  $$update public.inscricoes set situacao = 'cancelada', motivo_cancelamento = 'mudou', cancelada_por = 'eeeeeeee-0000-0000-0000-000000000002', cancelada_em = now()
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  '23514', null,
  'motivo fora da lista é recusado (CA-RF24-02)'
);

select throws_ok(
  $$update public.inscricoes set situacao = 'cancelada', motivo_cancelamento = 'desistencia', cancelada_por = 'eeeeeeee-0000-0000-0000-000000000001', cancelada_em = now()
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  '42501', null,
  'o cancelamento registra quem o fez'
);

select lives_ok(
  $$update public.inscricoes set situacao = 'cancelada', motivo_cancelamento = 'desistencia', cancelada_por = 'eeeeeeee-0000-0000-0000-000000000002', cancelada_em = now()
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  'voluntário cancela com motivo da lista, sem explicação (CA-RF24-01)'
);

select throws_ok(
  $$update public.inscricoes set situacao = 'ativa', motivo_cancelamento = null, cancelada_por = null, cancelada_em = null
    where id = 'eeeeeeee-5555-0000-0000-000000000001'$$,
  'P0001', 'inscrição cancelada não pode ser alterada',
  'o cancelamento fica preservado (CA-RF24-04)'
);

select throws_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000002', 'eeeeeeee-0000-0000-0000-000000000002')$$,
  'P0001', 'lista de espera: só a coordenação confirma a inscrição',
  'com fila, a vaga liberada não é preenchida pelo voluntário (CA-RF25-04)'
);

set local request.jwt.claims = '{"sub":"eeeeeeee-0000-0000-0000-000000000001","role":"authenticated"}';

select throws_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000003', 'eeeeeeee-0000-0000-0000-000000000001')$$,
  'P0001', 'lista de espera: a vaga é do primeiro da fila',
  'a coordenação confirma respeitando a ordem (CA-RF25-04)'
);

select lives_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('eeeeeeee-3333-0000-0000-000000000001', 'eeeeeeee-4444-0000-0000-000000000002', 'eeeeeeee-0000-0000-0000-000000000001')$$,
  'a coordenação confirma o primeiro da fila (CA-RF25-04)'
);

select is(
  (select situacao from public.lista_espera where id = 'eeeeeeee-6666-0000-0000-000000000001'),
  'inscrito',
  'a entrada da fila é encerrada quando a inscrição é confirmada'
);

select lives_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('eeeeeeee-3333-0000-0000-000000000002', 'eeeeeeee-4444-0000-0000-000000000001', 'eeeeeeee-0000-0000-0000-000000000001')$$,
  'quem teve a inscrição cancelada pode ser inscrito em outra turma'
);

set local request.jwt.claims = '{"sub":"eeeeeeee-0000-0000-0000-000000000002","role":"authenticated"}';

select lives_ok(
  $$update public.lista_espera set situacao = 'retirado', encerrado_por = 'eeeeeeee-0000-0000-0000-000000000002', encerrado_em = now()
    where id = 'eeeeeeee-6666-0000-0000-000000000002'$$,
  'voluntário retira participante da fila'
);

select throws_ok(
  $$update public.lista_espera set situacao = 'aguardando', encerrado_por = null, encerrado_em = null
    where id = 'eeeeeeee-6666-0000-0000-000000000002'$$,
  'P0001', 'registro da lista de espera já encerrado',
  'entrada encerrada não volta para a fila'
);

select * from finish();
rollback;
