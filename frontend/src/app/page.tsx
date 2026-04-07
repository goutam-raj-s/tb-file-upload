"use client";

import { useState, useEffect } from 'react';
import AuthForm from '../components/Auth/AuthForm';
import Dashboard from '../components/Dashboard/Dashboard';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <main>
      {isAuthenticated ? (
        <Dashboard onLogout={() => {
          localStorage.removeItem('token');
          setIsAuthenticated(false);
        }} />
      ) : (
        <AuthForm onLogin={() => setIsAuthenticated(true)} />
      )}
    </main>
  );
}
