-- ============================================================
-- FitRef MVP Schema
-- 在 Supabase Dashboard → SQL Editor 里运行此文件
-- ============================================================

-- ============================================================
-- 1. 用户当前训练计划
-- ============================================================
create table if not exists user_plans (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  plan_id         text not null,           -- 对应 plans.json 中的计划 ID
  start_date      date not null default current_date,
  current_week    int  not null default 1,
  current_day     int  not null default 1,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  -- 每个用户同时只能有一套激活计划
  unique (user_id)
);

-- updated_at 自动更新触发器
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger user_plans_updated_at
  before update on user_plans
  for each row execute function update_updated_at();

-- ============================================================
-- 2. 打卡记录
-- ============================================================
create table if not exists checkins (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references auth.users(id) on delete cascade,
  plan_id              text not null,
  week                 int  not null,
  day                  int  not null,
  completed_exercises  text[] not null default '{}',  -- 完成的动作 ID 列表
  completed_at         timestamptz not null default now(),

  -- 同一用户同一计划同一周同一天只能打卡一次
  unique (user_id, plan_id, week, day)
);

-- ============================================================
-- 3. Row Level Security（RLS）
-- 用户只能读写自己的数据
-- ============================================================

alter table user_plans enable row level security;
alter table checkins    enable row level security;

-- user_plans：只能操作自己的行
create policy "user_plans: select own"
  on user_plans for select
  using (auth.uid() = user_id);

create policy "user_plans: insert own"
  on user_plans for insert
  with check (auth.uid() = user_id);

create policy "user_plans: update own"
  on user_plans for update
  using (auth.uid() = user_id);

create policy "user_plans: delete own"
  on user_plans for delete
  using (auth.uid() = user_id);

-- checkins：只能操作自己的行
create policy "checkins: select own"
  on checkins for select
  using (auth.uid() = user_id);

create policy "checkins: insert own"
  on checkins for insert
  with check (auth.uid() = user_id);

create policy "checkins: delete own"
  on checkins for delete
  using (auth.uid() = user_id);

-- ============================================================
-- 4. 索引（查询优化）
-- ============================================================

-- 按用户查打卡记录（历史记录页最常用的查询）
create index if not exists checkins_user_id_idx
  on checkins (user_id, completed_at desc);

-- ============================================================
-- 完成
-- 表：user_plans, checkins
-- 策略：每张表 RLS 全开，只允许操作自己的行
-- ============================================================
