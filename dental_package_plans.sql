-- ============================================================
--  dental_package_plans.sql
--  Run once in the Supabase SQL Editor for Joyful Smile Clinic.
--  Safe to re-run.
--
--  Dental package plans (Plan A, B, C …) composed on the
--  Dashboard → Package Plans module. One set shared by all clinics.
--  "Archive" sets is_active = false; nothing is deleted by the app.
-- ============================================================

create table if not exists public.dental_package_plans (
    id uuid primary key default gen_random_uuid(),
    plan_code text not null,                  -- A, B, C …
    name text not null default '',
    lines jsonb not null default '[]'::jsonb, -- [{item_id, desc, note, qty, unit_price}]
    package_price numeric(12,2),              -- null = use the line total
    notes text,
    is_active boolean not null default true,
    created_by text,
    updated_by text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Heading printed above the treatment list.
alter table public.dental_package_plans add column if not exists heading text;

-- Each letter is used by one active plan at a time.
create unique index if not exists dental_package_plans_code_uidx
    on public.dental_package_plans (upper(plan_code))
    where is_active;

-- Same open policy as the other clinic tables. Admin-only editing is
-- enforced in the app screen, not by the database.
alter table public.dental_package_plans enable row level security;

drop policy if exists dental_package_plans_anon_all on public.dental_package_plans;
create policy dental_package_plans_anon_all
    on public.dental_package_plans
    for all
    using (true)
    with check (true);

notify pgrst, 'reload schema';
