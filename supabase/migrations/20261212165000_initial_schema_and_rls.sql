create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now(),
  constraint departments_name_not_empty check (length(btrim(name)) > 0)
);

insert into public.departments (name, description)
values
  ('HR', 'People operations, leave, and employee support'),
  ('IT', 'Technology support, equipment, and software access'),
  ('Finance', 'Payroll and finance requests'),
  ('Administration', 'Office facilities and general administration')
on conflict (name) do update
set description = excluded.description;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'employee',
  department_id uuid references public.departments (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint profiles_full_name_not_empty check (length(btrim(full_name)) > 0),
  constraint profiles_role_check check (role in ('employee', 'manager', 'admin'))
);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.profiles (id) on delete restrict,
  title text not null,
  description text not null,
  category text not null,
  priority text not null default 'Medium',
  department_id uuid not null references public.departments (id) on delete restrict,
  assigned_to uuid references public.profiles (id) on delete set null,
  ai_summary text,
  request_type text,
  ai_reason text,
  requires_approval boolean not null default true,
  admin_review_required boolean not null default false,
  approval_status text not null default 'Pending',
  work_status text not null default 'Not Started',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint requests_title_not_empty check (length(btrim(title)) > 0),
  constraint requests_description_not_empty check (length(btrim(description)) > 0),
  constraint requests_category_check check (
    category in (
      'Leave',
      'IT Support',
      'IT Equipment',
      'Software Access',
      'Payroll',
      'Office Facilities',
      'Other'
    )
  ),
  constraint requests_priority_check check (priority in ('Low', 'Medium', 'High', 'Urgent')),
  constraint requests_approval_status_check check (
    approval_status in ('Pending', 'Approved', 'Rejected', 'More Information Required')
  ),
  constraint requests_work_status_check check (
    work_status in ('Not Started', 'In Progress', 'Completed')
  )
);

create table public.approvals (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests (id) on delete cascade,
  manager_id uuid not null references public.profiles (id) on delete restrict,
  decision text not null,
  comments text,
  created_at timestamptz not null default now(),
  constraint approvals_decision_check check (
    decision in ('Approved', 'Rejected', 'More Information Required')
  )
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid references public.requests (id) on delete set null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  constraint notifications_message_not_empty check (length(btrim(message)) > 0)
);

create index requests_employee_created_idx
  on public.requests (employee_id, created_at desc);
create index requests_assignee_status_created_idx
  on public.requests (assigned_to, approval_status, created_at desc);
create index requests_department_status_created_idx
  on public.requests (department_id, approval_status, created_at desc);
create index approvals_request_created_idx
  on public.approvals (request_id, created_at desc);
create index approvals_manager_created_idx
  on public.approvals (manager_id, created_at desc);
create index notifications_user_created_idx
  on public.notifications (user_id, created_at desc);
create index notifications_unread_user_idx
  on public.notifications (user_id)
  where is_read = false;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger requests_set_updated_at
before update on public.requests
for each row execute function public.set_updated_at();

create or replace function public.sync_auth_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_name text;
begin
  profile_name := coalesce(
    nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
    split_part(new.email, '@', 1)
  );

  insert into public.profiles (id, full_name, email)
  values (new.id, profile_name, lower(new.email))
  on conflict (id) do update
  set full_name = excluded.full_name,
      email = excluded.email;

  return new;
end;
$$;

revoke all on function public.sync_auth_user_profile() from public, anon, authenticated;

create trigger workflow_profile_from_auth_user
after insert or update of email, raw_user_meta_data on auth.users
for each row execute function public.sync_auth_user_profile();

create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role
  from public.profiles as p
  where p.id = (select auth.uid())
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_user_role() = 'admin', false)
$$;

create or replace function public.can_manage_department(target_department_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles as p
    where p.id = (select auth.uid())
      and p.role = 'manager'
      and p.department_id = target_department_id
  )
$$;

create or replace function public.can_access_request(target_request_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.requests as r
    where r.id = target_request_id
      and (
        r.employee_id = (select auth.uid())
        or public.is_admin()
        or (
          public.current_user_role() = 'manager'
          and (
            r.assigned_to = (select auth.uid())
            or public.can_manage_department(r.department_id)
          )
        )
      )
  )
$$;

create or replace function public.can_view_profile(target_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    target_profile_id = (select auth.uid())
    or public.is_admin()
    or (
      public.current_user_role() = 'manager'
      and exists (
        select 1
        from public.requests as r
        where r.employee_id = target_profile_id
          and (
            r.assigned_to = (select auth.uid())
            or public.can_manage_department(r.department_id)
          )
      )
    )
$$;

revoke all on function public.current_user_role() from public, anon;
revoke all on function public.is_admin() from public, anon;
revoke all on function public.can_manage_department(uuid) from public, anon;
revoke all on function public.can_access_request(uuid) from public, anon;
revoke all on function public.can_view_profile(uuid) from public, anon;
grant execute on function public.current_user_role() to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.can_manage_department(uuid) to authenticated;
grant execute on function public.can_access_request(uuid) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;

alter table public.departments enable row level security;
alter table public.profiles enable row level security;
alter table public.requests enable row level security;
alter table public.approvals enable row level security;
alter table public.notifications enable row level security;

create policy departments_read_authenticated
on public.departments for select
to authenticated
using (true);

create policy departments_admin_insert
on public.departments for insert
to authenticated
with check (public.is_admin());

create policy departments_admin_update
on public.departments for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy departments_admin_delete
on public.departments for delete
to authenticated
using (public.is_admin());

create policy profiles_read_authorized
on public.profiles for select
to authenticated
using (public.can_view_profile(id));

create policy profiles_update_own_name
on public.profiles for update
to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy requests_read_owner_manager_admin
on public.requests for select
to authenticated
using (
  employee_id = (select auth.uid())
  or public.is_admin()
  or (
    public.current_user_role() = 'manager'
    and (
      assigned_to = (select auth.uid())
      or public.can_manage_department(department_id)
    )
  )
);

create policy approvals_read_request_participants
on public.approvals for select
to authenticated
using (public.can_access_request(request_id));

create policy notifications_read_own
on public.notifications for select
to authenticated
using (user_id = (select auth.uid()));

create policy notifications_mark_own_read
on public.notifications for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

revoke all on table
  public.departments,
  public.profiles,
  public.requests,
  public.approvals,
  public.notifications
from anon, authenticated;

grant select on table
  public.departments,
  public.profiles,
  public.requests,
  public.approvals,
  public.notifications
to authenticated;
grant insert, update, delete on public.departments to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant update (is_read) on public.notifications to authenticated;
grant all on table
  public.departments,
  public.profiles,
  public.requests,
  public.approvals,
  public.notifications
to service_role;
