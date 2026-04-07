"use client";

import { useState, useEffect } from 'react';
import AuthForm from '../components/Auth/AuthForm';
import Dashboard from '../components/Dashboard/Dashboard';
import Link from 'next/link';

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

  if (isAuthenticated) {
    return (
      <Dashboard onLogout={() => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
      }} />
    );
  }

  return (
    <main style={{ fontFamily: 'sans-serif' }}>
      {/* Hero Section */}
      <section style={{ padding: '100px 20px', textAlign: 'center', background: 'linear-gradient(to bottom, #f8fafc, #ffffff)' }}>
        <h1 style={{ fontSize: '56px', fontWeight: 800, color: 'var(--foreground)', letterSpacing: '-1.5px', marginBottom: '24px', maxWidth: '800px', margin: '0 auto 24px' }}>
          Upload <span style={{ color: 'var(--primary)' }}>Gigabytes</span> without breaking a sweat.
        </h1>
        <p style={{ fontSize: '20px', color: '#64748b', maxWidth: '600px', margin: '0 auto 40px' }}>
          TbScale splits your massive files into intelligent chunks, streaming them safely in parallel directly to AWS S3. Uninterrupted.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <a href="#login" style={{
            padding: '16px 32px',
            background: 'var(--foreground)',
            color: 'white',
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '16px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
          }}>Start Uploading Now</a>
          <Link href="/features" style={{
            padding: '16px 32px',
            background: 'white',
            color: 'var(--foreground)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '16px'
          }}>Read the Docs</Link>
        </div>
      </section>

      {/* Auth Section Anchored */}
      <section id="login" style={{ padding: '40px 20px', background: 'var(--surface)' }}>
        <AuthForm onLogin={() => setIsAuthenticated(true)} />
      </section>
    </main>
  );
}
