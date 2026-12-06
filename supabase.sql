-- Ejecuta todo este script en Supabase > SQL Editor.
-- Crea tabla y bucket para la galería pública y restringe escrituras a usuarios autenticados.

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  media_type text not null check (media_type in ('image','video')),
  storage_path text not null,
  public_url text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.gallery enable row level security;

drop policy if exists "Public can view published gallery" on public.gallery;
create policy "Public can view published gallery"
on public.gallery for select
using (published = true);

drop policy if exists "Authenticated users can view all gallery" on public.gallery;
create policy "Authenticated users can view all gallery"
on public.gallery for select to authenticated
using (true);

drop policy if exists "Authenticated users can insert gallery" on public.gallery;
create policy "Authenticated users can insert gallery"
on public.gallery for insert to authenticated
with check (true);

drop policy if exists "Authenticated users can delete gallery" on public.gallery;
create policy "Authenticated users can delete gallery"
on public.gallery for delete to authenticated
using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/webm'])
on conflict (id) do update set public = true, file_size_limit = 52428800,
allowed_mime_types = array['image/jpeg','image/png','image/webp','video/mp4','video/webm'];

drop policy if exists "Public can view gallery files" on storage.objects;
create policy "Public can view gallery files"
on storage.objects for select
using (bucket_id = 'gallery');

drop policy if exists "Authenticated users can upload gallery files" on storage.objects;
create policy "Authenticated users can upload gallery files"
on storage.objects for insert to authenticated
with check (bucket_id = 'gallery');

drop policy if exists "Authenticated users can delete gallery files" on storage.objects;
create policy "Authenticated users can delete gallery files"
on storage.objects for delete to authenticated
using (bucket_id = 'gallery');
