-- PERFU LUXE · Configuración de la base de datos
-- Pegá todo esto en Supabase > SQL Editor > New query y tocá "Run". Se corre una sola vez.

create table if not exists public.productos (
  id          bigint generated always as identity primary key,
  nombre      text not null,
  marca       text not null,
  categoria   text default '',
  ml          text default '',
  precio      numeric default 0,      -- 0 = "Consultar precio"
  precio_antes numeric default 0,     -- precio tachado (oferta); 0 = sin oferta
  stock       boolean default true,
  imagen      text default '',
  descripcion text default '',
  creado      timestamptz default now()
);

alter table public.productos enable row level security;

-- Cualquiera puede VER los productos (la tienda)
drop policy if exists "ver productos" on public.productos;
create policy "ver productos" on public.productos for select using (true);

-- Solo usuarios con sesión iniciada (administradores) pueden cambiar
drop policy if exists "admin inserta" on public.productos;
create policy "admin inserta" on public.productos for insert to authenticated with check (true);
drop policy if exists "admin edita" on public.productos;
create policy "admin edita" on public.productos for update to authenticated using (true) with check (true);
drop policy if exists "admin borra" on public.productos;
create policy "admin borra" on public.productos for delete to authenticated using (true);

-- Carpeta pública para las fotos de los perfumes
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do update set public = true;

drop policy if exists "ver fotos" on storage.objects;
create policy "ver fotos" on storage.objects for select using (bucket_id = 'fotos');
drop policy if exists "admin sube fotos" on storage.objects;
create policy "admin sube fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos');
drop policy if exists "admin cambia fotos" on storage.objects;
create policy "admin cambia fotos" on storage.objects for update to authenticated using (bucket_id = 'fotos');
drop policy if exists "admin borra fotos" on storage.objects;
create policy "admin borra fotos" on storage.objects for delete to authenticated using (bucket_id = 'fotos');

-- Si la tabla ya existía, agrega la columna de ofertas:
alter table public.productos add column if not exists precio_antes numeric default 0;

-- Permisos de la tabla (los proyectos nuevos de Supabase no los dan solos)
grant usage on schema public to anon, authenticated;
grant select on public.productos to anon, authenticated;
grant insert, update, delete on public.productos to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Dos catálogos separados (mayorista / minorista)
alter table public.productos add column if not exists catalogo text not null default 'mayorista';

-- Aromas de los decants (uno por renglón; "Aroma = precio" si tiene otro precio)
alter table public.productos add column if not exists opciones text default '';
