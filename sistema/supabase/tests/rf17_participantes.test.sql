-- RF17: atualização com trilha de alterações, inativação só pela Coordenação e desligamento das turmas.

begin;
create extension if not exists pgtap with schema extensions;
select plan(21);

insert into auth.users (id, aud, role, email) values
  ('dddddddd-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord17@teste.local'),
  ('dddddddd-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol17@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('dddddddd-0000-0000-0000-000000000001', 'Coordenação RF17', 'coordenacao'),
  ('dddddddd-0000-0000-0000-000000000002', 'Voluntária RF17', 'voluntario');

insert into public.turmas (id, atividade, data_inicio, data_termino, dias_semana, horario, vagas, criado_por) values
  ('dddddddd-3333-0000-0000-000000000001', 'Crochê', current_date - 10, current_date + 30, array['terca'], '14:00', 1, 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-3333-0000-0000-000000000002', 'Capoeira', current_date, current_date + 60, array['sabado'], '09:00', 5, 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-3333-0000-0000-000000000003', 'Pintura', current_date - 90, current_date - 1, array['quarta'], '10:00', 5, 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-3333-0000-0000-000000000004', 'Teatro', current_date, current_date + 30, array['sexta'], '15:00', 1, 'dddddddd-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, telefone, criado_por) values
  ('dddddddd-4444-0000-0000-000000000001', 'Ana Teste', '2000-01-01', '61999990000', 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-4444-0000-0000-000000000002', 'Bia Teste', '2001-02-02', null, 'dddddddd-0000-0000-0000-000000000001');

insert into public.inscricoes (id, turma_id, participante_id, criado_por) values
  ('dddddddd-5555-0000-0000-000000000001', 'dddddddd-3333-0000-0000-000000000001', 'dddddddd-4444-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-5555-0000-0000-000000000002', 'dddddddd-3333-0000-0000-000000000002', 'dddddddd-4444-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-5555-0000-0000-000000000003', 'dddddddd-3333-0000-0000-000000000003', 'dddddddd-4444-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-5555-0000-0000-000000000004', 'dddddddd-3333-0000-0000-000000000004', 'dddddddd-4444-0000-0000-000000000002', 'dddddddd-0000-0000-0000-000000000001');

insert into public.lista_espera (id, turma_id, participante_id, registrado_por) values
  ('dddddddd-6666-0000-0000-000000000001', 'dddddddd-3333-0000-0000-000000000004', 'dddddddd-4444-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000001'),
  ('dddddddd-6666-0000-0000-000000000002', 'dddddddd-3333-0000-0000-000000000001', 'dddddddd-4444-0000-0000-000000000002', 'dddddddd-0000-0000-0000-000000000001');

set local role anon;
select is((select count(*) from public.participantes_alteracoes), 0::bigint, 'visitante não lê a trilha de alterações (CA-RF17-06)');
do $$
begin
  update public.participantes set nome = 'Invadido' where id = 'dddddddd-4444-0000-0000-000000000001';
exception when insufficient_privilege then null;
end
$$;
reset role;
select is((select nome from public.participantes where id = 'dddddddd-4444-0000-0000-000000000001'), 'Ana Teste', 'visitante não altera cadastro (CA-RF17-05)');

set local role authenticated;
set local request.jwt.claims = '{"sub":"dddddddd-0000-0000-0000-000000000002","role":"authenticated"}';

select lives_ok(
  $$update public.participantes set telefone = '61988887777', observacoes = 'Alergia a amendoim'
    where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  'voluntário atualiza os dados do participante (CA-RF17-01)'
);

select results_eq(
  $$select campo, valor_anterior, valor_novo, autor_id from public.participantes_alteracoes
    where participante_id = 'dddddddd-4444-0000-0000-000000000001' order by campo$$,
  $$values ('observacoes', null::text, 'Alergia a amendoim'::text, 'dddddddd-0000-0000-0000-000000000002'::uuid),
           ('telefone', '61999990000', '61988887777', 'dddddddd-0000-0000-0000-000000000002'::uuid)$$,
  'a alteração guarda autor, campo, valor anterior e valor novo (CA-RF17-06)'
);

select isnt((select alterado_em from public.participantes_alteracoes where campo = 'telefone' and participante_id = 'dddddddd-4444-0000-0000-000000000001'), null, 'a alteração guarda data e hora (CA-RF17-06)');

select throws_ok(
  $$update public.participantes set nome = ' ' where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  '23514', null,
  'alteração sem nome completo é recusada (CA-RF17-02)'
);

select throws_ok(
  $$update public.participantes set data_nascimento = null where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  '23502', null,
  'alteração sem data de nascimento é recusada (CA-RF17-02)'
);

select throws_ok(
  $$update public.participantes set situacao = 'inativo' where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  '42501', 'só a coordenação inativa participantes',
  'voluntário não inativa participante (CA-RF17-05)'
);

select throws_ok(
  $$update public.participantes set criado_por = 'dddddddd-0000-0000-0000-000000000002' where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  'P0001', 'a identificação do cadastro não pode ser alterada',
  'a autoria do cadastro é preservada'
);

set local request.jwt.claims = '{"sub":"dddddddd-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$update public.participantes set situacao = 'inativo' where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  'coordenação inativa participante (CA-RF17-03)'
);

select is(
  (select inativado_por from public.participantes where id = 'dddddddd-4444-0000-0000-000000000001'),
  'dddddddd-0000-0000-0000-000000000001'::uuid,
  'a inativação registra quem a fez'
);

select results_eq(
  $$select id, situacao, motivo_cancelamento, cancelada_por from public.inscricoes
    where participante_id = 'dddddddd-4444-0000-0000-000000000001' order by id$$,
  $$values ('dddddddd-5555-0000-0000-000000000001'::uuid, 'cancelada'::text, 'desligamento'::text, 'dddddddd-0000-0000-0000-000000000001'::uuid),
           ('dddddddd-5555-0000-0000-000000000002'::uuid, 'cancelada'::text, 'desligamento'::text, 'dddddddd-0000-0000-0000-000000000001'::uuid),
           ('dddddddd-5555-0000-0000-000000000003'::uuid, 'ativa'::text, null::text, null::uuid)$$,
  'inscrições em turmas em andamento são canceladas com "desligamento"; a turma encerrada fica no histórico (CA-RF17-04 / RN07)'
);

select is(
  (select count(*) from public.inscricoes where turma_id = 'dddddddd-3333-0000-0000-000000000001' and situacao = 'ativa'),
  0::bigint,
  'a vaga da turma fica livre (CA-RF17-04)'
);

select is(
  (select situacao from public.lista_espera where id = 'dddddddd-6666-0000-0000-000000000001'),
  'retirado',
  'o participante inativado sai da lista de espera'
);

select is(
  (select count(*) from public.lista_espera where turma_id = 'dddddddd-3333-0000-0000-000000000001' and situacao = 'aguardando'),
  1::bigint,
  'a vaga liberada fica para quem aguarda na fila, sem inscrição automática (RN14)'
);

select is(
  (select valor_novo from public.participantes_alteracoes
    where participante_id = 'dddddddd-4444-0000-0000-000000000001' and campo = 'situacao'),
  'inativo',
  'a inativação entra na trilha de alterações'
);

select is(
  (select count(*) from public.inscricoes where participante_id = 'dddddddd-4444-0000-0000-000000000001'),
  3::bigint,
  'nenhuma inscrição é apagada na inativação (RN06)'
);

select is(
  (select count(*) from public.participantes where id = 'dddddddd-4444-0000-0000-000000000001'),
  1::bigint,
  'o cadastro inativo continua no banco para o histórico (CA-RF17-03 / RN06)'
);

select throws_ok(
  $$update public.participantes set telefone = '61900000000' where id = 'dddddddd-4444-0000-0000-000000000001'$$,
  'P0001', 'participante inativo não pode ser alterado',
  'cadastro inativo não é mais alterado'
);

select throws_ok(
  $$insert into public.inscricoes (turma_id, participante_id, criado_por)
    values ('dddddddd-3333-0000-0000-000000000002', 'dddddddd-4444-0000-0000-000000000001', 'dddddddd-0000-0000-0000-000000000001')$$,
  'P0001', 'participante inativo não pode ser inscrito',
  'participante inativo não volta a ser inscrito (RN12)'
);

select is(
  (select situacao from public.participantes where id = 'dddddddd-4444-0000-0000-000000000002'),
  'ativo',
  'a inativação não afeta outros participantes'
);

select * from finish();
rollback;
