-- Price quotations (Dashboard → Price Quotation).
-- Run once in the Supabase SQL Editor. Safe to run again.

create extension if not exists pgcrypto;

create table if not exists public.quotations (
    id                    uuid primary key default gen_random_uuid(),
    quote_no              text not null,
    patient_id            uuid,
    patient_no            text,
    patient_name          text not null,
    patient_chinese_name  text,
    patient_phone         text,
    clinic_id             text,
    clinic_tag            text,
    doctor_id             text,
    status                text not null default 'draft'
                          check (status in ('draft', 'presented', 'accepted', 'declined')),
    options               jsonb not null default '[]'::jsonb,
    accepted_option       text,
    quote_date            date not null default current_date,
    valid_until           date,
    notes                 text,
    internal_note         text,
    total                 numeric(12, 2) not null default 0,
    presented_at          timestamptz,
    accepted_at           timestamptz,
    declined_at           timestamptz,
    decline_reason        text,
    created_by            text,
    updated_by            text,
    created_at            timestamptz not null default now(),
    updated_at            timestamptz not null default now()
);

create unique index if not exists quotations_quote_no_uidx on public.quotations (quote_no);
create index if not exists quotations_patient_idx on public.quotations (patient_id);
create index if not exists quotations_updated_idx on public.quotations (updated_at desc);

alter table public.quotations enable row level security;

drop policy if exists anon_all on public.quotations;
create policy anon_all on public.quotations for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.quotations to anon, authenticated;

-- Package plans: title heading added after the first release.
alter table if exists public.dental_package_plans add column if not exists heading text;

notify pgrst, 'reload schema';
