alter table public.familias add column chave_envio uuid unique;
alter table public.participantes add column chave_envio uuid unique;
