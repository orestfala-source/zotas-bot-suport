create table if not exists public.users (
 id bigint primary key, first_name text not null default 'Telegram user',
 username text, language text not null default 'uk', created_at timestamptz not null default now()
);
create table if not exists public.tickets (
 id bigint generated always as identity primary key,
 user_id bigint not null references public.users(id) on delete cascade,
 status text not null default 'open' check(status in ('open','closed')),
 created_at timestamptz not null default now(), closed_at timestamptz
);
create table if not exists public.messages (
 id bigint generated always as identity primary key,
 ticket_id bigint not null references public.tickets(id) on delete cascade,
 sender_id bigint not null, sender_type text not null check(sender_type in ('user','admin')),
 message_text text, created_at timestamptz not null default now()
);
create index if not exists tickets_user_id_idx on public.tickets(user_id);
create index if not exists messages_ticket_id_idx on public.messages(ticket_id);
alter table public.users enable row level security;
alter table public.tickets enable row level security;
alter table public.messages enable row level security;
-- No public policies: all database access goes through server-side service key.
