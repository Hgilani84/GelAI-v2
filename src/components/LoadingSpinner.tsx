// components/LoadingSpinner.tsx
// Simple loading spinner used while authentication state initializes.

import React from 'react';
import '../styles/auth.css';

export const LoadingSpinner = () => (
  <div className="spinner-page">
    <div className="spinner" aria-label="Loading" />
  </div>
);
