// pages/Chat.tsx
// Chat UI page.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../hooks/useAuth';
import '../styles/chat.css';

const initialConversations = [
  {
    id: '1',
    title: 'Welcome',
    updatedAt: 'Today',
  },
  {
    id: '2',
    title: 'Product feedback',
    updatedAt: 'Yesterday',
  },
];

const initialMessages = [
  {
    id: 'assistant-1',
    role: 'assistant',
    content: 'Hello! I am your assistant. Type a message below to get started.',
  },
];

export const Chat = () => {
  const navigate = useNavigate();
  const { user, isLoading, logout } = useAuth();
  const [selectedConversationId, setSelectedConversationId] = useState('1');
  const [conversations] = useState(initialConversations);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login', { replace: true });
    }
  }, [user, isLoading, navigate]);

  const conversationTitle = useMemo(() => {
    const conversation = conversations.find((item) => item.id === selectedConversationId);
    return conversation?.title ?? 'New chat';
  }, [conversations, selectedConversationId]);

  const handleSend = async () => {
    if (!draft.trim()) {
      return;
    }

    setIsSending(true);
    const messageText = draft.trim();
    setDraft('');

    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: 'user', content: messageText },
    ]);

    await new Promise((resolve) => setTimeout(resolve, 300));

    setMessages((current) => [
      ...current,
      { id: `assistant-${Date.now()}`, role: 'assistant', content: 'This is a placeholder response from Gemini.' },
    ]);

    setIsSending(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleTextareaInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  if (!user) {
    return <div>Loading authentication state…</div>;
  }

  return (
    <div className="chat-page">
      <aside className="sidebar">
        <header>
          <h2>GelAI-v2</h2>
          <button className="new-chat-button" type="button" onClick={() => setSelectedConversationId('1')}>
            + New Chat
          </button>
        </header>

        <div className="conversation-list">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              type="button"
              className={`conversation-item ${conversation.id === selectedConversationId ? 'active' : ''}`}
              onClick={() => setSelectedConversationId(conversation.id)}
            >
              <span>{conversation.title}</span>
              <small>{conversation.updatedAt}</small>
            </button>
          ))}
        </div>
      </aside>

      <section className="chat-main">
        <div className="chat-header">
          <div>
            <h1>{conversationTitle}</h1>
            <p>Signed in as {user.email ?? 'user'}</p>
          </div>
          <button type="button" className="send-button" onClick={logout} disabled={isLoading}>
            Log out
          </button>
        </div>

        <div className="chat-body">
          <div className="message-area">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-row ${message.role === 'user' ? 'message-user' : 'message-assistant'}`}
              >
                <div className={`message-bubble ${message.role === 'user' ? 'message-user' : 'message-assistant'}`}>
                  <div className="message-role">{message.role === 'user' ? 'You' : 'Assistant'}</div>
                  <div className="message-content markdown-content">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-footer">
          <form className="input-form" onSubmit={(event) => { event.preventDefault(); handleSend(); }}>
            <div className="textarea-wrapper">
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  handleTextareaInput();
                }}
                onKeyDown={handleKeyDown}
                placeholder="Send a message..."
                rows={1}
              />
            </div>
            <button className="send-button" type="submit" disabled={isSending || !draft.trim()}>
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
