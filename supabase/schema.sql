-- Manna Chat — lista de espera (já aplicado no projeto Supabase "mannachat")

create table if not exists public.waitlist (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  nome          text check (char_length(nome) <= 80),
  email         text check (char_length(email) <= 120),
  whatsapp      text check (char_length(whatsapp) <= 30),
  dificuldade   text check (char_length(dificuldade) <= 500),
  origem        text check (char_length(origem) <= 60),   -- vem do ?ref= no link
  consentimento boolean not null default false,
  constraint contato_obrigatorio check (email is not null or whatsapp is not null)
);
create unique index if not exists waitlist_email_unique on public.waitlist (lower(email)) where email is not null;
create unique index if not exists waitlist_whatsapp_unique on public.waitlist (whatsapp) where whatsapp is not null;
alter table public.waitlist enable row level security;

-- Visitantes do site podem apenas INSERIR (com consentimento). Ninguém de fora lê a lista.
create policy "site pode inserir na lista" on public.waitlist
  for insert to anon with check (consentimento = true);
grant insert on public.waitlist to anon;
revoke select, update, delete on public.waitlist from anon;

-- Consultas úteis (rode no SQL Editor do Supabase):
-- select count(*) from waitlist;
-- select origem, count(*) from waitlist group by origem order by 2 desc;
-- select dificuldade from waitlist where dificuldade is not null order by created_at desc;
