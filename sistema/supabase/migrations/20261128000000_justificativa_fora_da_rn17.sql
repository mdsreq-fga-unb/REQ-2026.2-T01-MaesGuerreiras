-- Issue #135: a justificativa de falta (RF29, RN16) não é uma correção da chamada (RF30, RN17).
-- Voluntário ou Coordenação justificam uma falta em qualquer dia, sem ter registrado a chamada e sem
-- motivo de correção. Qualquer outra alteração continua sujeita à RN17, e todas seguem auditadas (RNF19).

create or replace function public.registrar_alteracao_frequencia()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_eh_coord boolean;
  v_mesmo_dia boolean;
  v_motivo text;
  v_so_justifica boolean;
begin
  select public.eh_coordenacao() into v_eh_coord;
  v_mesmo_dia := (old.registrado_em::date = current_date);
  v_motivo := nullif(btrim(coalesce(current_setting('app.motivo_correcao', true), '')), '');

  -- RN16: só passa a justificada uma falta ainda não justificada, com motivo, sem mudar mais nada.
  v_so_justifica := not old.presente and not new.presente
    and not old.justificada and new.justificada
    and nullif(btrim(coalesce(new.motivo_justificativa, '')), '') is not null
    and new.chamada_id = old.chamada_id
    and new.participante_id = old.participante_id
    and new.registrado_por = old.registrado_por
    and new.registrado_em = old.registrado_em;

  -- RN17: vale para as correções, não para a justificativa.
  if not v_so_justifica then
    if not v_eh_coord then
      if old.registrado_por is distinct from (select auth.uid()) then
        raise exception 'voluntário só corrige frequência registrada por ele mesmo' using errcode = '42501';
      end if;
      if not v_mesmo_dia then
        raise exception 'voluntário só corrige frequência até o fim do mesmo dia' using errcode = '42501';
      end if;
    elsif v_motivo is null then
      raise exception 'coordenação deve informar o motivo da correção' using errcode = 'P0001';
    end if;
  end if;

  if old.presente is distinct from new.presente then
    insert into public.frequencias_alteracoes (frequencia_id, autor_id, campo, valor_anterior, valor_novo, motivo)
    values (old.id, (select auth.uid()), 'presente', old.presente::text, new.presente::text, v_motivo);
  end if;

  if old.justificada is distinct from new.justificada then
    insert into public.frequencias_alteracoes (frequencia_id, autor_id, campo, valor_anterior, valor_novo, motivo)
    values (old.id, (select auth.uid()), 'justificada', old.justificada::text, new.justificada::text, v_motivo);
  end if;

  if old.motivo_justificativa is distinct from new.motivo_justificativa then
    insert into public.frequencias_alteracoes (frequencia_id, autor_id, campo, valor_anterior, valor_novo, motivo)
    values (old.id, (select auth.uid()), 'motivo_justificativa', old.motivo_justificativa, new.motivo_justificativa, v_motivo);
  end if;

  new.atualizado_em := now();
  return new;
end;
$$;
