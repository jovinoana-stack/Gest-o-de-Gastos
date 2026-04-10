-- Gestão de Gastos - Construção
create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id),
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  role text not null check (role in ('owner','editor','viewer')),
  created_at timestamptz not null default now(),
  unique(project_id, user_id)
);

create table if not exists entries (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  date date not null,
  description text not null,
  value numeric(14,2) not null check (value >= 0),
  observation text,
  responsible text not null,
  entry_type text not null,
  origin text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists launches (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  type text not null,
  date date not null,
  description text not null,
  category text not null,
  responsible text not null,
  supplier text,
  quantity numeric(14,3),
  unit_value numeric(14,2),
  total_value numeric(14,2) not null,
  money_origin text not null,
  due_date date,
  payment_status text not null,
  reimburse_builder boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists launch_installments (
  id uuid primary key default gen_random_uuid(),
  launch_id uuid not null references launches(id) on delete cascade,
  has_down_payment boolean not null default false,
  down_payment numeric(14,2),
  installment_count int not null,
  installment_value numeric(14,2) not null,
  total_interest numeric(14,2) not null,
  interest_note text,
  original_cost numeric(14,2) not null,
  final_cost numeric(14,2) not null
);

create table if not exists reimbursements (
  id uuid primary key default gen_random_uuid(),
  launch_id uuid not null unique references launches(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  total_receivable numeric(14,2) not null,
  total_received numeric(14,2) not null default 0,
  status text not null default 'pendente',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists reimbursement_receipts (
  id uuid primary key default gen_random_uuid(),
  reimbursement_id uuid not null references reimbursements(id) on delete cascade,
  date date not null,
  value numeric(14,2) not null,
  note text,
  created_at timestamptz not null default now()
);

alter table projects enable row level security;
alter table project_members enable row level security;
alter table entries enable row level security;
alter table launches enable row level security;
alter table launch_installments enable row level security;
alter table reimbursements enable row level security;
alter table reimbursement_receipts enable row level security;

create policy "project member access" on projects
for all using (
  exists (
    select 1 from project_members pm
    where pm.project_id = id and pm.user_id = auth.uid()
  )
);
