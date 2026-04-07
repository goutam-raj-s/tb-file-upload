export default function Footer() {
  return (
    <footer style={{
      background: '#fff',
      borderTop: '1px solid var(--border)',
      padding: '48px 32px',
      marginTop: 'auto',
      color: '#64748b',
      fontSize: '14px'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--foreground)', marginBottom: '16px' }}>TbScale</h3>
          <p style={{ maxWidth: '300px' }}>Industrial grade large file upload system built for absolute reliability and speed. Powered by S3, Node.js, and MongoDB.</p>
        </div>
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ color: 'var(--foreground)' }}>Product</strong>
            <a href="/features">Features</a>
            <a href="/pricing">Pricing</a>
            <a href="#">API Documentation</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <strong style={{ color: 'var(--foreground)' }}>Company</strong>
            <a href="#">About Us</a>
            <a href="/contact">Contact</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: '1000px', margin: '48px auto 0', paddingTop: '24px', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <p>© 2026 TbScale Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
}
