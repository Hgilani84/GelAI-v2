// pages/Login.tsx
// Login UI page.

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Login = () => {
  const navigate = useNavigate();
  const { user, isLoading, error, login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && user) {
      navigate('/chat', { replace: true });
    }
  }, [user, isLoading, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!email || !password) {
      setFormError('Email and password are required.');
      return;
    }

    try {
      if (isSignUp) {
        await register(email, password);
      } else {
        await login(email, password);
      }
    } catch (submitError) {
      setFormError((submitError as Error).message);
    }
  };

  return (
    <main>
      <section>
        <h1>{isSignUp ? 'Create an account' : 'Sign in'}</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Working...' : isSignUp ? 'Sign up' : 'Sign in'}
          </button>

          {formError && (
            <p role="alert" style={{ color: 'red' }}>
              {formError}
            </p>
          )}
          {error && !formError && (
            <p role="alert" style={{ color: 'red' }}>
              {error}
            </p>
          )}
        </form>

        <button
          type="button"
          onClick={() => setIsSignUp((current) => !current)}
          disabled={isLoading}
        >
          {isSignUp ? 'Have an account? Sign in' : 'Need an account? Sign up'}
        </button>
      </section>
    </main>
  );
};
