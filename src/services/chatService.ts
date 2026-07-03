// services/chatService.ts
// Chat-related API and business logic.

import { getSupabaseClient } from '../lib/supabase';
import type { Chat, Message } from '../types/chat';

const supabase = getSupabaseClient();

const handleError = (error: Error | null, context: string) => {
  if (error) {
    throw new Error(`${context}: ${error.message}`);
  }
};

export const createChat = async (userId: string, title: string) => {
  const { data, error } = await supabase
    .from<Chat>('chats')
    .insert({ user_id: userId, title, is_archived: false })
    .select()
    .single();

  handleError(error, 'Failed to create chat');
  return data;
};

export const loadChats = async (userId: string) => {
  const { data, error } = await supabase
    .from<Chat>('chats')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  handleError(error, 'Failed to load chats');
  return data ?? [];
};

export const loadMessages = async (chatId: string) => {
  const { data, error } = await supabase
    .from<Message>('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true });

  handleError(error, 'Failed to load messages');
  return data ?? [];
};

export const sendMessage = async (chatId: string, role: string, content: string) => {
  const { data, error } = await supabase
    .from<Message>('messages')
    .insert({ chat_id: chatId, role, content })
    .select()
    .single();

  handleError(error, 'Failed to send message');
  return data;
};

export const deleteChat = async (chatId: string) => {
  const { error } = await supabase.from('chats').delete().eq('id', chatId);

  handleError(error, 'Failed to delete chat');
  return true;
};

export const renameChat = async (chatId: string, title: string) => {
  const { data, error } = await supabase
    .from<Chat>('chats')
    .update({ title, updated_at: new Date().toISOString() })
    .eq('id', chatId)
    .select()
    .single();

  handleError(error, 'Failed to rename chat');
  return data;
};
