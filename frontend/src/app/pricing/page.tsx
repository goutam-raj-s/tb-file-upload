export default function PricingPage() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, color: 'var(--foreground)', marginBottom: '16px', letterSpacing: '-1px' }}>Simple, transparent pricing</h1>
        <p style={{ fontSize: '20px', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>Pay only for what you use. No hidden fees or surprises.</p>
      </div>

      <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* Basic Plan */}
        <div style={{
          background: 'var(--surface)',
          padding: '40px',
          borderRadius: '24px',
          border: '1px solid var(--border)',
          width: '100%',
          maxWidth: '340px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        }}>
          <h3 style={{ fontSize: '24px', fontWeight: 600, color: 'var(--foreground)', marginBottom: '8px' }}>Developer</h3>
          <p style={{ color: '#64748b', marginBottom: '24px' }}>Perfect for side projects</p>
          <div style={{ fontSize: '48px', fontWeight: 800, color: 'var(--foreground)', marginBottom: '24px' }}>Free</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li>✓ 10 GB Storage</li>
            <li>✓ 500 MB Max File Size</li>
            <li>✓ Single Concurrent Upload</li>
            <li>✓ Community Support</li>
          </ul>
          <button style={{ width: '100%', padding: '12px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '8px', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>Get Started</button>
        </div>

        {/* Pro Plan */}
        <div style={{
          background: 'var(--primary)',
          padding: '40px',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '340px',
          boxShadow: '0 20px 25px -5px rgba(59, 130, 246, 0.3)',
          color: 'white',
          transform: 'scale(1.05)',
          zIndex: 10
        }}>
          <h3 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>Pro (Standard)</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '24px' }}>For professional workflows</p>
          <div style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px' }}>$29<span style={{ fontSize: '18px', fontWeight: 500, opacity: 0.8 }}>/mo</span></div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', color: 'rgba(255,255,255,0.9)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li>✓ 1 TB Storage</li>
            <li>✓ 50 GB Max File Size</li>
            <li>✓ 5 Concurrent Uploads</li>
            <li>✓ Priority Support</li>
          </ul>
          <button style={{ width: '100%', padding: '12px', background: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, color: 'var(--primary)', cursor: 'pointer' }}>Upgrade to Pro</button>
        </div>
      </div>
    </div>
  );
}
