export default function ContactPage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '80px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, color: 'var(--foreground)', marginBottom: '16px', letterSpacing: '-1px' }}>Get in Touch</h1>
        <p style={{ fontSize: '20px', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>Have questions about custom integrations or enterprise plans? Our engineering team is here to help.</p>
      </div>

      <div style={{
        background: 'var(--surface)',
        padding: '48px',
        borderRadius: '24px',
        border: '1px solid var(--border)',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
      }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>First Name</label>
              <input type="text" placeholder="John" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: '#f8fafc', fontSize: '15px', outline: 'none' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>Last Name</label>
              <input type="text" placeholder="Doe" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: '#f8fafc', fontSize: '15px', outline: 'none' }} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>Email Address</label>
            <input type="email" placeholder="john@example.com" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: '#f8fafc', fontSize: '15px', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>Message</label>
            <textarea placeholder="How can we help you?" rows={5} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: '#f8fafc', fontSize: '15px', outline: 'none', resize: 'vertical' }}></textarea>
          </div>
          <button type="submit" style={{ padding: '16px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '16px', cursor: 'pointer', boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)', marginTop: '8px' }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
