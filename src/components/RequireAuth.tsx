// components/RequireAuth.tsx
// Route wrapper to protect pages and redirect unauthenticated users.

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const { user, isLoading } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login', { replace: true, state: { from: location } });
    }
  }, [user, isLoading, navigate, location]);

  if (isLoading || !user) {
    return <div>Loading authentication state…</div>;
  }

  return children;
};
