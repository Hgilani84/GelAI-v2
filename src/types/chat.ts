// types/chat.ts
// Chat and message type definitions for GelAI-v2.

export interface Chat {
  id: string;
  user_id: string;
  title: string;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  chat_id: string;
  role: 'user' | 'assistant' | string;
  content: string;
  created_at: string;
}
