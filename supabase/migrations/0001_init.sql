-- supabase/migrations/0001_init.sql
-- Supabase schema for GelAI-v2

-- profiles table stores user metadata
create table if not exists profiles (
  id uuid primary key,
  email text unique not null,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- chats table stores conversation metadata for each user
create table if not exists chats (
  id uuid primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null,
  is_archived boolean default false not null
);

-- messages table stores chat messages with markdown content
create table if not exists messages (
  id uuid primary key,
  chat_id uuid references chats(id) on delete cascade not null,
  role text not null,
  content text not null,
  created_at timestamp with time zone default now() not null
);

-- Indexes for common queries
create index if not exists idx_chats_user_id_created_at on chats(user_id, created_at desc);
create index if not exists idx_messages_chat_id_created_at on messages(chat_id, created_at asc);
create index if not exists idx_profiles_email on profiles(email);

-- Enable row level security
alter table profiles enable row level security;
alter table chats enable row level security;
alter table messages enable row level security;

-- policies for profiles
create policy if not exists "profiles_select_own" on profiles
  for select using (auth.uid() = id);
create policy if not exists "profiles_insert_own" on profiles
  for insert with check (auth.uid() = id AND auth.email() = email);
create policy if not exists "profiles_update_own" on profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy if not exists "profiles_delete_own" on profiles
  for delete using (auth.uid() = id);

-- policies for chats
create policy if not exists "chats_select_own" on chats
  for select using (user_id = auth.uid());
create policy if not exists "chats_insert_own" on chats
  for insert with check (user_id = auth.uid());
create policy if not exists "chats_update_own" on chats
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy if not exists "chats_delete_own" on chats
  for delete using (user_id = auth.uid());

-- policies for messages
create policy if not exists "messages_select_own" on messages
  for select using (
    exists (
      select 1 from chats where chats.id = messages.chat_id and chats.user_id = auth.uid()
    )
  );
create policy if not exists "messages_insert_own" on messages
  for insert with check (
    exists (
      select 1 from chats where chats.id = messages.chat_id and chats.user_id = auth.uid()
    )
  );
create policy if not exists "messages_update_own" on messages
  for update using (
    exists (
      select 1 from chats where chats.id = messages.chat_id and chats.user_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from chats where chats.id = messages.chat_id and chats.user_id = auth.uid()
    )
  );
create policy if not exists "messages_delete_own" on messages
  for delete using (
    exists (
      select 1 from chats where chats.id = messages.chat_id and chats.user_id = auth.uid()
    )
  );
