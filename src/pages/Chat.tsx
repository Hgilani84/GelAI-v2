// pages/Chat.tsx
// Protected Chat placeholder page for authenticated users.

import React from 'react';
import { useAuthContext } from '../components/AuthProvider';
import '../styles/auth.css';

export const Chat = () => {
  const { user, logout, isLoading } = useAuthContext();

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Chat</h1>
        <p>Welcome back, {user?.email ?? 'user'}.</p>
        <p>Authentication is complete. Chat functionality is not implemented in this PR.</p>
        <button type="button" disabled={isLoading} onClick={logout}>
          Log out
        </button>
      </section>
    </main>
  );
};
