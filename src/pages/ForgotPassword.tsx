// pages/ForgotPassword.tsx
// Forgot password page to request a password reset email.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../components/AuthProvider';
import '../styles/auth.css';

export const ForgotPassword = () => {
  const { sendPasswordReset, isLoading, error } = useAuthContext();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setStatus(null);

    if (!email) {
      setFormError('Email is required.');
      return;
    }

    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      await sendPasswordReset(email, redirectTo);
      setStatus('If that email exists, a reset link was sent.');
    } catch (submitError) {
      setFormError((submitError as Error).message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Reset your password</h1>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Sending…' : 'Send reset link'}
          </button>

          {(formError || error || status) && (
            <div className="auth-message">
              {formError || error || status}
            </div>
          )}
        </form>

        <p className="auth-footer">
          Remembered your password? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
};
