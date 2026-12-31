-- Record optional phone numbers and SMS consent from the public contact form.
-- Safe to run on existing Keep Waco Wagging projects.

alter table if exists public.contact_messages
  add column if not exists phone text;

alter table if exists public.contact_messages
  add column if not exists sms_consent boolean default false;

alter table if exists public.contact_messages
  add column if not exists sms_consent_at timestamptz;
