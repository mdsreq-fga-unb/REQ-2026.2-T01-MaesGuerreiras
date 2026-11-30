-- RF21: atualizar turma sem prejudicar os inscritos (RN09, RN10).

create function public.validar_atualizacao_turma()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_inscritos integer;
begin
  if new.criado_por <> old.criado_por or new.criado_em <> old.criado_em then
    raise exception 'a identificação da turma não pode ser alterada' using errcode = 'P0001';
  end if;

  if new.vagas < old.vagas then
    select count(*) into v_inscritos
    from public.inscricoes
    where turma_id = new.id and situacao = 'ativa';

    if new.vagas < v_inscritos then
      raise exception 'vagas abaixo dos inscritos: %', v_inscritos using errcode = 'P0001';
    end if;
  end if;

  new.atualizado_em := now();
  return new;
end;
$$;

create trigger turmas_validar_atualizacao
  before update on public.turmas
  for each row
  execute function public.validar_atualizacao_turma();
