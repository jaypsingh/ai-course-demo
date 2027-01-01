create table public.faq_entries (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.faq_entries enable row level security;

revoke all on table public.faq_entries from anon, authenticated;
grant select on table public.faq_entries to anon;

create policy "Public visitors can read published FAQs"
  on public.faq_entries
  for select
  to anon
  using (is_published = true);

insert into public.faq_entries (question, answer, is_published)
values
  (
    'Do I need prior programming experience to take the course?',
    'No. The course starts with beginner-friendly examples and introduces programming ideas step by step.',
    true
  ),
  (
    'How long can I access the course materials?',
    'Learners can revisit the lessons and downloadable notes for twelve months after enrollment.',
    true
  ),
  (
    'Are live mentoring sessions included?',
    'Yes. The fictional course includes a monthly group mentoring session where learners can discuss projects and questions.',
    true
  );
