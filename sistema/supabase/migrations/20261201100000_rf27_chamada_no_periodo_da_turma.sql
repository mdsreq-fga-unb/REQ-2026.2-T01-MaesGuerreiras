-- RF27: a chamada só abre dentro do período da turma, além da data do encontro (RN15).

create or replace function public.validar_abertura_chamada()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_data_brasilia date;
  v_dias_semana text[];
  v_inicio date;
  v_termino date;
  v_dia_semana text;
begin
  v_data_brasilia := (now() at time zone 'America/Sao_Paulo')::date;
  if new.data_encontro <> v_data_brasilia then
    raise exception 'a chamada só pode ser aberta na data do encontro (RN15)'
      using errcode = 'P0001';
  end if;

  select t.dias_semana, t.data_inicio, t.data_termino
    into v_dias_semana, v_inicio, v_termino
    from public.turmas t
   where t.id = new.turma_id;

  if new.data_encontro < v_inicio or new.data_encontro > v_termino then
    raise exception 'a data do encontro está fora do período da turma (RN15)'
      using errcode = 'P0001';
  end if;

  v_dia_semana := (
    array['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado']
  )[extract(dow from new.data_encontro)::integer + 1];

  if not (v_dia_semana = any(coalesce(v_dias_semana, '{}'::text[]))) then
    raise exception 'a data informada não corresponde a um dia de encontro da turma (RN15)'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;
