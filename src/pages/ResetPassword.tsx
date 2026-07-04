// pages/ResetPassword.tsx
// Reset password page for updating a password after token recovery.

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../components/AuthProvider';
import '../styles/auth.css';

export const ResetPassword = () => {
  const navigate = useNavigate();
  const { user, resetPassword, isLoading, error } = useAuthContext();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && user && success) {
      navigate('/chat', { replace: true });
    }
  }, [user, isLoading, success, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSuccess(null);

    if (!password || !confirmPassword) {
      setFormError('Both password fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    try {
      await resetPassword(password);
      setSuccess('Your password has been updated. Redirecting to chat…');
    } catch (submitError) {
      setFormError((submitError as Error).message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Choose a new password</h1>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="password">New password</label>
          <input
            id="password"
            type="password"
            value={password}
            autoComplete="new-password"
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <label htmlFor="confirmPassword">Confirm new password</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            autoComplete="new-password"
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Updating…' : 'Update password'}
          </button>

          {(formError || error || success) && (
            <div className="auth-message">{formError || error || success}</div>
          )}
        </form>

        <p className="auth-footer">
          <Link to="/login">Back to sign in</Link>
        </p>
      </section>
    </main>
  );
};
