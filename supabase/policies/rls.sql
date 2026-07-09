alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.users enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.farmers enable row level security;
alter table public.applications enable row level security;
alter table public.blogs enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.messages enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.site_settings enable row level security;
alter table public.hero_slides enable row level security;
alter table public.faqs enable row level security;

create policy "Public can read active products" on public.products
for select using (is_active = true);

create policy "Public can read product images" on public.product_images
for select using (true);

create policy "Public can read published blogs" on public.blogs
for select using (is_published = true);

create policy "Public can read published testimonials" on public.testimonials
for select using (is_published = true);

create policy "Public can read active hero slides" on public.hero_slides
for select using (is_active = true);

create policy "Public can read faqs" on public.faqs
for select using (true);

create policy "Public can create contact messages" on public.messages
for insert with check (true);

create policy "Public can subscribe newsletter" on public.newsletter_subscribers
for insert with check (true);

create policy "Public can create farmer profiles" on public.farmers
for insert with check (true);

create policy "Public can create applications" on public.applications
for insert with check (true);

create policy "Authenticated users can read own profile" on public.users
for select using (auth.uid() = id);

create policy "Admins full access products" on public.products
for all using (
  exists (
    select 1 from public.users u
    join public.roles r on r.id = u.role_id
    where u.id = auth.uid() and r.name = 'admin'
  )
);
