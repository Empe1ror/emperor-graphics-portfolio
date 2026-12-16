create extension if not exists pgcrypto;
create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,category text not null,description text not null default '',images text[] not null default '{}',published boolean not null default false,sort_order integer not null default 0,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),constraint projects_images_nonempty check(cardinality(images)>0));
alter table public.projects enable row level security;
drop policy if exists "Public read published" on public.projects;
create policy "Public read published" on public.projects for select using(published=true);
drop policy if exists "Admin manage projects" on public.projects;
create policy "Admin manage projects" on public.projects for all using((auth.jwt()->>'email')='YOUR_ADMIN_EMAIL') with check((auth.jwt()->>'email')='YOUR_ADMIN_EMAIL');
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portfolio-images','portfolio-images',true,8388608,array['image/jpeg','image/png','image/webp','image/gif']) on conflict(id) do update set public=true,file_size_limit=8388608,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "Public view portfolio images" on storage.objects;
create policy "Public view portfolio images" on storage.objects for select using(bucket_id='portfolio-images');
drop policy if exists "Admin upload portfolio images" on storage.objects;
create policy "Admin upload portfolio images" on storage.objects for insert with check(bucket_id='portfolio-images' and (auth.jwt()->>'email')='YOUR_ADMIN_EMAIL');
drop policy if exists "Admin update portfolio images" on storage.objects;
create policy "Admin update portfolio images" on storage.objects for update using(bucket_id='portfolio-images' and (auth.jwt()->>'email')='YOUR_ADMIN_EMAIL') with check(bucket_id='portfolio-images' and (auth.jwt()->>'email')='YOUR_ADMIN_EMAIL');
drop policy if exists "Admin delete portfolio images" on storage.objects;
create policy "Admin delete portfolio images" on storage.objects for delete using(bucket_id='portfolio-images' and (auth.jwt()->>'email')='YOUR_ADMIN_EMAIL');
insert into public.projects(title,category,description,images,published,sort_order) values
('Tommy''s Gadget','Brand Identity','A complete visual identity presentation for a modern gadget brand, built to communicate innovation, trust, and a clean tech-forward presence across multiple branded touchpoints.',array['/assets/Tommys-gadget-1.jpg','/assets/Tommys-gadget-2.jpg','/assets/Tommys-gadget-3.jpg','/assets/Tommys-gadget-4.jpg','/assets/Tommys-gadget-5.jpg','/assets/Tommys-gadget-6.jpg','/assets/Tommys-gadget-7.jpg','/assets/Tommys-gadget-8.jpg','/assets/Tommys-gadget-9.jpg','/assets/Tommys-gadget-10.jpg'],true,1),
('FADLUX','Brand Identity','A luxury-inspired identity system with refined typography, premium visual direction, and polished presentation assets created for a sophisticated audience.',array['/assets/Fadlux-1.jpg','/assets/Fadlux-2.jpg','/assets/Fadlux-3.jpg','/assets/Fadlux-4.jpg','/assets/Fadlux-5.jpg','/assets/Fadlux-6.jpg'],true,2),
('Adebeez Global Services','Logo Design','A clean corporate logo and supporting branding assets designed to express credibility, professionalism, and global business reach.',array['/assets/ADEBEEZ-1.jpg','/assets/ADEBEEZ-2.jpg'],true,3),
('Ominik Fashion','Logo Design','A bold fashion identity crafted to improve recognition and give the brand a stronger visual signature across logo and banner applications.',array['/assets/OMINIK-FASHION-1.jpg','/assets/OMINIK-FASHION-2.jpg'],true,4),
('Scent of Grace','Logo Design','A refined and elegant logo direction for a perfume brand, shaped to reflect luxury, softness, and premium appeal in both mark and presentation.',array['/assets/SCENTS-OF-GRACE-1.jpg','/assets/SCENTS-OF-GRACE-2.jpg'],true,5),
('Shegxy Footwear','Logo Design','A modern footwear identity designed to feel energetic, stylish, and commercially strong, supported by both logo and banner asset previews.',array['/assets/shegxy-footwear-1.jpg','/assets/shegxy-footwear-2.jpg'],true,6);
