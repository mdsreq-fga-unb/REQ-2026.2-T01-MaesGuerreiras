
create or replace function public.validar_abertura_chamada()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_data_brasilia date;
  v_dias_semana text[];
  v_dia_semana text;
begin
  -- A data atual deve respeitar o fuso horário de Brasília.
  v_data_brasilia := (now() at time zone 'America/Sao_Paulo')::date;

  if new.data_encontro <> v_data_brasilia then
    raise exception 'a chamada só pode ser aberta na data do encontro (RN15)'
      using errcode = 'P0001';
  end if;

  -- Recupera os dias cadastrados para a turma.
  select t.dias_semana
    into v_dias_semana
    from public.turmas t
   where t.id = new.turma_id;

  -- Extrai o dia da semana: 0 = domingo, 1 = segunda, ..., 6 = sábado.
  v_dia_semana := (
    array[
      'domingo',
      'segunda',
      'terca',
      'quarta',
      'quinta',
      'sexta',
      'sabado'
    ]
  )[extract(dow from new.data_encontro)::integer + 1];

  if not (v_dia_semana = any(coalesce(v_dias_semana, '{}'::text[]))) then
    raise exception 'a data informada não corresponde a um dia de encontro da turma (RN15)'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;
