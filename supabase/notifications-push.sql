-- À exécuter une fois dans Supabase SQL Editor avant d'activer les notifications push.
create table if not exists public.push_abonnements (
  id uuid primary key default gen_random_uuid(),
  utilisateur_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  cle_p256dh text not null,
  cle_auth text not null,
  cree_le timestamptz not null default now()
);

create table if not exists public.push_evenements (
  id uuid primary key default gen_random_uuid(),
  creneau_id uuid not null references public.creneaux(id) on delete cascade,
  type text not null check (type in ('1h', '10min')),
  debut timestamptz not null,
  cree_le timestamptz not null default now(),
  unique (creneau_id, type, debut)
);

create index if not exists push_abonnements_utilisateur_idx on public.push_abonnements(utilisateur_id);
create index if not exists push_evenements_creneau_idx on public.push_evenements(creneau_id);
alter table public.push_abonnements enable row level security;
alter table public.push_evenements enable row level security;
-- L'API vérifie le rôle admin, puis utilise la clé serveur Supabase.
