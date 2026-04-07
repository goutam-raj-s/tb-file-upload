"use client";

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      width: '100%',
      padding: '16px 32px',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <Link href="/" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.5px' }}>
          ☁️ TbScale
        </Link>
        <div style={{ display: 'flex', gap: '24px', fontSize: '15px', fontWeight: 500, color: '#64748b' }}>
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div>
        <Link href="/" style={{
          padding: '8px 16px',
          background: 'var(--foreground)',
          color: '#fff',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '14px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          Open App
        </Link>
      </div>
    </nav>
  );
}
