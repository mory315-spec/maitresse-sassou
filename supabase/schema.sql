-- Schéma Supabase — site Maîtresse Sassou
-- À coller dans Supabase > SQL Editor, puis exécuter une seule fois.

-- 1. Profils (un par compte : parent ou admin)
create table public.profils (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  prenom text,
  nom text,
  pays text,
  fuseau text default 'Asia/Dubai',
  role text not null default 'parent' check (role in ('parent', 'admin')),
  cree_le timestamptz default now()
);

-- Crée le profil automatiquement à l'inscription
create function public.nouveau_profil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profils (id, email) values (new.id, new.email);
  -- Rattache les élèves ajoutés par l'enseignante avec cet e-mail
  update public.enfants set parent_id = new.id
    where parent_id is null and lower(email_parent) = lower(new.email);
  return new;
end $$;
create trigger a_l_inscription after insert on auth.users
  for each row execute function public.nouveau_profil();

create function public.est_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profils where id = auth.uid() and role = 'admin');
$$;

-- 2. Enfants (données minimales : prénom et niveau, RGPD)
create table public.enfants (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.profils on delete cascade, -- vide si le parent n'a pas encore de compte
  email_parent text,
  prenom text not null,
  niveau text,
  cree_le timestamptz default now()
);

-- 3. Créneaux de cours en direct
create table public.creneaux (
  id uuid primary key default gen_random_uuid(),
  debut timestamptz not null,
  duree_min int not null default 45,
  enfant_id uuid references public.enfants on delete set null,
  zoom_lien text,
  zoom_id text,
  rappel_24h boolean default false,
  rappel_1h boolean default false,
  statut text not null default 'libre' check (statut in ('libre', 'reserve', 'annule', 'termine')),
  cree_le timestamptz default now()
);

-- 4. Produits (livrets PDF, programmes, séances, forfaits)
create table public.produits (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('livret', 'programme', 'seance', 'forfait')),
  titre text not null,
  description text,
  niveau text,
  prix_centimes int not null,
  devise text not null default 'eur',
  fichier_path text,
  programme_id uuid,
  actif boolean default true,
  cree_le timestamptz default now()
);

-- 5. Commandes
create table public.commandes (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profils on delete cascade,
  produit_id uuid not null references public.produits,
  stripe_session text,
  montant_centimes int not null,
  statut text not null default 'en_attente' check (statut in ('en_attente', 'payee', 'remboursee')),
  cree_le timestamptz default now()
);

-- 6. Programmes en ligne : programmes > modules > leçons
create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  niveau text check (niveau in ('CP', 'CE1', 'CE2', 'CM1', 'CM2')),
  titre text not null,
  description text,
  publie boolean default false,
  cree_le timestamptz default now()
);
alter table public.produits add constraint produits_programme_fk
  foreign key (programme_id) references public.programmes on delete set null;

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes on delete cascade,
  titre text not null,
  ordre int not null default 0
);

create table public.lecons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules on delete cascade,
  titre text not null,
  texte text,
  video_url text, -- lien Vimeo ou Bunny Stream
  ressources jsonb default '[]',
  quiz jsonb default '[]', -- [{ "question": "...", "bonne": "...", "mauvaises": ["...", "..."] }]
  ordre int not null default 0
);

-- Progression de chaque ENFANT : une ligne par étape validée
create table public.progression (
  enfant_id uuid not null references public.enfants on delete cascade,
  lecon_id uuid not null references public.lecons on delete cascade,
  score int,
  terminee_le timestamptz default now(),
  primary key (enfant_id, lecon_id)
);

-- Accès donné à la main par l'enseignante (en attendant Stripe, ou pour offrir un programme)
-- L'accès est donné à un ENFANT (c'est lui qui suit le programme)
create table public.acces_programmes (
  enfant_id uuid not null references public.enfants on delete cascade,
  programme_id uuid not null references public.programmes on delete cascade,
  donne_le timestamptz default now(),
  primary key (enfant_id, programme_id)
);

-- Vrai si l'un des enfants du parent connecté a accès au programme (ou si c'est l'admin)
create function public.a_acces(prog uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select est_admin() or exists (
    select 1 from acces_programmes a join enfants e on e.id = a.enfant_id
    where e.parent_id = auth.uid() and a.programme_id = prog);
$$;

-- 7. Sécurité (RLS) : chacun ne voit que ses données, l'admin voit tout
alter table public.profils enable row level security;
alter table public.enfants enable row level security;
alter table public.creneaux enable row level security;
alter table public.produits enable row level security;
alter table public.commandes enable row level security;
alter table public.programmes enable row level security;
alter table public.modules enable row level security;
alter table public.lecons enable row level security;
alter table public.progression enable row level security;
alter table public.acces_programmes enable row level security;

create policy "profil : soi ou admin" on profils for select using (id = auth.uid() or est_admin());
-- Un parent peut modifier son profil mais pas son rôle (fonction séparée pour éviter une récursion RLS)
create function public.mon_role() returns text
language sql stable security definer set search_path = public as $$
  select role from profils where id = auth.uid();
$$;
create policy "profil : modifier soi" on profils for update using (id = auth.uid())
  with check (id = auth.uid() and role = mon_role());

create policy "enfants : parent ou admin" on enfants for all
  using (parent_id = auth.uid() or est_admin()) with check (parent_id = auth.uid() or est_admin());

create policy "creneaux : libres visibles" on creneaux for select
  using (statut = 'libre' or est_admin()
    or enfant_id in (select id from enfants where parent_id = auth.uid()));
create policy "creneaux : admin gere" on creneaux for all using (est_admin()) with check (est_admin());

create policy "produits : actifs visibles" on produits for select using (actif or est_admin());
create policy "produits : admin gere" on produits for all using (est_admin()) with check (est_admin());

create policy "commandes : parent ou admin" on commandes for select using (parent_id = auth.uid() or est_admin());

create policy "programmes : publies visibles" on programmes for select using (publie or est_admin());
create policy "programmes : admin gere" on programmes for all using (est_admin()) with check (est_admin());

create policy "modules : visibles" on modules for select using (true);
create policy "modules : admin gere" on modules for all using (est_admin()) with check (est_admin());

create policy "lecons : acheteurs" on lecons for select
  using (a_acces((select programme_id from modules m where m.id = module_id)));
create policy "lecons : admin gere" on lecons for all using (est_admin()) with check (est_admin());

create policy "acces : parent ou admin" on acces_programmes for select
  using (est_admin() or enfant_id in (select id from enfants where parent_id = auth.uid()));
create policy "acces : admin gere" on acces_programmes for all using (est_admin()) with check (est_admin());

-- Lecture seule pour le parent : la validation d'une étape passe par le serveur (vérification du quiz)
create policy "progression : parent ou admin" on progression for select
  using (est_admin() or enfant_id in (select id from enfants where parent_id = auth.uid()));

-- Les réservations et les commandes sont écrites par le serveur (clé service), pas par le navigateur.

-- 8. Après la première connexion de l'enseignante, la passer admin :
-- update profils set role = 'admin' where email = 'SON-EMAIL';

-- 9. Programmes auxquels le parent connecté a accès
create function public.mes_programmes() returns table (programme_id uuid)
language sql stable security definer set search_path = public as $$
  select distinct a.programme_id from acces_programmes a join enfants e on e.id = a.enfant_id
  where e.parent_id = auth.uid();
$$;

-- 10. Les 5 programmes du CP au CM2 (brouillons, à remplir dans le back-office)
insert into public.programmes (niveau, titre, description) values
  ('CP',  'Programme CP',  'Apprendre à lire et à écrire, découvrir les nombres.'),
  ('CE1', 'Programme CE1', 'Lire avec aisance, écrire des phrases, calculer.'),
  ('CE2', 'Programme CE2', 'Consolider la lecture, la grammaire et les quatre opérations.'),
  ('CM1', 'Programme CM1', 'Comprendre des textes plus longs, découvrir les fractions.'),
  ('CM2', 'Programme CM2', 'Préparer l''entrée au collège en français et en mathématiques.');

insert into public.modules (programme_id, titre, ordre)
select p.id, m.titre, m.ordre from public.programmes p
cross join (values ('FRANÇAIS', 0), ('MATHÉMATIQUES', 1)) as m(titre, ordre);

-- 11. Témoignages des parents (affichés sur la page d'accueil et la page /avis)
create table public.temoignages (
  id uuid primary key default gen_random_uuid(),
  auteur text not null,
  texte text not null,
  note int not null default 5 check (note between 1 and 5),
  ordre int not null default 0,
  visible boolean not null default true,
  cree_le timestamptz default now()
);
alter table public.temoignages enable row level security;
create policy "temoignages : visibles" on temoignages for select using (visible or est_admin());
create policy "temoignages : admin gere" on temoignages for all using (est_admin()) with check (est_admin());

-- 12. Sécurité : la fonction du déclencheur ne doit pas être appelable depuis l'API
revoke execute on function public.nouveau_profil() from public, anon, authenticated;
revoke execute on function public.mes_programmes() from public, anon;

-- 13. Les visiteurs voient seulement le titre des étapes des programmes publiés (pour le comptage),
-- jamais le texte des leçons ni les réponses. Le site lit le contenu complet côté serveur.
create policy "lecons : titres des programmes publies" on lecons for select
  using (exists (select 1 from modules m join programmes p on p.id = m.programme_id
                 where m.id = lecons.module_id and p.publie));
revoke select on public.lecons from anon, authenticated;
grant select (id, module_id, titre, ordre) on public.lecons to anon, authenticated;
