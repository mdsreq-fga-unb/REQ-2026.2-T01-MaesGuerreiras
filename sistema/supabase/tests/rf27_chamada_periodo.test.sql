-- RF27: a chamada só abre na data do encontro e dentro do período da turma (RN15).

begin;
create extension if not exists pgtap with schema extensions;
select plan(3);

insert into auth.users (id, aud, role, email) values
  ('27272727-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord27@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('27272727-0000-0000-0000-000000000001', 'Coordenação RF27', 'coordenacao');

insert into public.turmas (id, atividade, data_inicio, data_termino, dias_semana, horario, vagas, criado_por) values
  ('27272727-3333-0000-0000-000000000001', 'Começa depois', (now() at time zone 'America/Sao_Paulo')::date + 7, (now() at time zone 'America/Sao_Paulo')::date + 60,
   array['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'], '14:00', 5, '27272727-0000-0000-0000-000000000001'),
  ('27272727-3333-0000-0000-000000000002', 'Já terminou', (now() at time zone 'America/Sao_Paulo')::date - 60, (now() at time zone 'America/Sao_Paulo')::date - 1,
   array['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'], '14:00', 5, '27272727-0000-0000-0000-000000000001'),
  ('27272727-3333-0000-0000-000000000003', 'Em andamento', (now() at time zone 'America/Sao_Paulo')::date - 7, (now() at time zone 'America/Sao_Paulo')::date + 7,
   array['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'], '14:00', 5, '27272727-0000-0000-0000-000000000001');

set local role authenticated;
set local request.jwt.claims = '{"sub":"27272727-0000-0000-0000-000000000001","role":"authenticated"}';

select throws_ok(
  $$insert into public.chamadas (turma_id, data_encontro, aberta_por)
    values ('27272727-3333-0000-0000-000000000001', (now() at time zone 'America/Sao_Paulo')::date, '27272727-0000-0000-0000-000000000001')$$,
  'P0001', 'a data do encontro está fora do período da turma (RN15)',
  'turma que ainda não começou não abre chamada'
);

select throws_ok(
  $$insert into public.chamadas (turma_id, data_encontro, aberta_por)
    values ('27272727-3333-0000-0000-000000000002', (now() at time zone 'America/Sao_Paulo')::date, '27272727-0000-0000-0000-000000000001')$$,
  'P0001', 'a data do encontro está fora do período da turma (RN15)',
  'turma que já terminou não abre chamada'
);

select lives_ok(
  $$insert into public.chamadas (turma_id, data_encontro, aberta_por)
    values ('27272727-3333-0000-0000-000000000003', (now() at time zone 'America/Sao_Paulo')::date, '27272727-0000-0000-0000-000000000001')$$,
  'turma em andamento abre chamada no dia de encontro (CA-RF27-01)'
);

select * from finish();
rollback;
