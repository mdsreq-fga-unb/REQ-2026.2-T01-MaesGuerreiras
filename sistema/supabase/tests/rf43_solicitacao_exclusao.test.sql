-- RF43: solicitação de exclusão de dados, com etapas datadas e aviso ao titular (RNF13).

begin;
create extension if not exists pgtap with schema extensions;
select plan(17);

insert into auth.users (id, aud, role, email) values
  ('43434343-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'coord43@teste.local'),
  ('43434343-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'vol43@teste.local');

insert into public.perfis (id, nome, perfil) values
  ('43434343-0000-0000-0000-000000000001', 'Coordenação RF43', 'coordenacao'),
  ('43434343-0000-0000-0000-000000000002', 'Voluntária RF43', 'voluntario');

insert into public.familias (id, nome_responsavel, telefone, logradouro, cidade, criado_por) values
  ('43434343-1111-0000-0000-000000000001', 'Família RF43', '61999990000', 'Quadra 1', 'Estrutural', '43434343-0000-0000-0000-000000000001');

insert into public.participantes (id, nome, data_nascimento, telefone, criado_por) values
  ('43434343-2222-0000-0000-000000000001', 'Participante RF43', '2000-01-01', '61999990001', '43434343-0000-0000-0000-000000000001');

set local role authenticated;
set local request.jwt.claims = '{"sub":"43434343-0000-0000-0000-000000000002","role":"authenticated"}';

select throws_ok(
  $$insert into public.solicitacoes_exclusao (familia_id, recebida_em, registrada_por)
    values ('43434343-1111-0000-0000-000000000001', current_date, '43434343-0000-0000-0000-000000000002')$$,
  '42501', null,
  'voluntário não registra solicitação (CA-RF43-06)'
);

set local request.jwt.claims = '{"sub":"43434343-0000-0000-0000-000000000001","role":"authenticated"}';

select lives_ok(
  $$insert into public.solicitacoes_exclusao (id, familia_id, motivo, recebida_em, registrada_por)
    values ('43434343-3333-0000-0000-000000000001', '43434343-1111-0000-0000-000000000001', 'Pedido por telefone', current_date - 3, '43434343-0000-0000-0000-000000000001')$$,
  'coordenação registra solicitação vinculada à família (CA-RF43-01)'
);

select is(
  (select etapa || ' ' || titular_nome || ' ' || (etapa_em = current_date - 3)::text from public.solicitacoes_exclusao where id = '43434343-3333-0000-0000-000000000001'),
  'recebida Família RF43 true',
  'a solicitação começa na etapa recebida, com a data de recebimento e o nome do titular'
);

select is(
  (select count(*) from public.solicitacoes_exclusao_etapas where solicitacao_id = '43434343-3333-0000-0000-000000000001' and etapa = 'recebida'),
  1::bigint,
  'a etapa recebida fica registrada com a data (CA-RF43-02)'
);

select throws_ok(
  $$insert into public.solicitacoes_exclusao (recebida_em, registrada_por)
    values (current_date, '43434343-0000-0000-0000-000000000001')$$,
  'P0001', 'a solicitação precisa de um titular cadastrado',
  'solicitação sem titular cadastrado é recusada'
);

select throws_ok(
  $$insert into public.solicitacoes_exclusao (participante_id, recebida_em, registrada_por)
    values ('43434343-2222-0000-0000-000000000001', current_date + 1, '43434343-0000-0000-0000-000000000001')$$,
  'P0001', 'a data de recebimento não pode estar no futuro',
  'recebimento no futuro é recusado'
);

select throws_ok(
  $$update public.solicitacoes_exclusao set titular_avisado_em = current_date
    where id = '43434343-3333-0000-0000-000000000001'$$,
  '23514', null,
  'o aviso ao titular só é registrado com a resposta'
);

select lives_ok(
  $$update public.solicitacoes_exclusao set etapa = 'em_analise', etapa_em = current_date - 2
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'coordenação passa a solicitação para em análise (CA-RF43-02)'
);

select throws_ok(
  $$update public.solicitacoes_exclusao set etapa = 'negada', etapa_em = current_date
    where id = '43434343-3333-0000-0000-000000000001'$$,
  '23514', null,
  'negativa sem justificativa é recusada (CA-RF43-03)'
);

select throws_ok(
  $$update public.solicitacoes_exclusao set etapa = 'atendida', etapa_em = current_date - 5
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'P0001', 'a data da etapa não pode ser anterior à etapa anterior',
  'a etapa não volta no tempo'
);

select lives_ok(
  $$update public.solicitacoes_exclusao set etapa = 'negada', etapa_em = current_date - 1,
      justificativa_negativa = 'Dados exigidos por obrigação legal'
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'coordenação nega com justificativa (CA-RF43-03)'
);

select throws_ok(
  $$update public.solicitacoes_exclusao set etapa = 'atendida', etapa_em = current_date
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'P0001', 'mudança de etapa não permitida',
  'solicitação respondida não muda de etapa'
);

select lives_ok(
  $$update public.solicitacoes_exclusao set titular_avisado_em = current_date
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'coordenação registra a data do aviso ao titular (CA-RF43-04)'
);

select throws_ok(
  $$update public.solicitacoes_exclusao set titular_avisado_em = current_date - 1
    where id = '43434343-3333-0000-0000-000000000001'$$,
  'P0001', 'o aviso ao titular já foi registrado',
  'o aviso registrado não é reescrito'
);

select is(
  (select string_agg(etapa || ':' || (data - current_date)::text || ':' || coalesce(justificativa, '-'), ',' order by registrada_em, data)
    from public.solicitacoes_exclusao_etapas where solicitacao_id = '43434343-3333-0000-0000-000000000001'),
  'recebida:-3:-,em_analise:-2:-,negada:-1:Dados exigidos por obrigação legal',
  'a consulta posterior traz cada etapa com sua data e a justificativa da negativa (CA-RF43-05)'
);

set local request.jwt.claims = '{"sub":"43434343-0000-0000-0000-000000000002","role":"authenticated"}';

select is(
  (select count(*) from public.solicitacoes_exclusao where id::text like '43434343-%'),
  0::bigint,
  'voluntário não consulta as solicitações (CA-RF43-06)'
);

select is(
  (select count(*) from public.solicitacoes_exclusao_etapas where solicitacao_id = '43434343-3333-0000-0000-000000000001'),
  0::bigint,
  'voluntário não consulta as etapas (CA-RF43-06)'
);

select * from finish();
rollback;
