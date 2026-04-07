export default function FeaturesPage() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, color: 'var(--foreground)', marginBottom: '16px', letterSpacing: '-1px' }}>Enterprise-Grade Features</h1>
        <p style={{ fontSize: '20px', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>Everything you need to handle massive file payloads without skipping a beat.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <FeatureCard 
          icon="⚡" 
          title="Resumable Uploads" 
          description="Never lose progress. Client-side state securely syncs chunks so you can pause and resume gigabyte-scale transfers instantly."
        />
        <FeatureCard 
          icon="🛡️" 
          title="Bank-Level Security" 
          description="Advanced JWT verification and S3 pre-signed direct upload ensures file payloads never hit our backend memory."
        />
        <FeatureCard 
          icon="🚀" 
          title="Parallelized Streaming" 
          description="Send up to 5 chunks concurrently with automated sizing to optimize network saturation."
        />
        <FeatureCard 
          icon="💾" 
          title="Intelligent Storage" 
          description="Fully integrated with AWS S3 Object Storage with highly reliable multipart assembly and automated garbage collection."
        />
        <FeatureCard 
          icon="📊" 
          title="Dashboard Analytics" 
          description="Manage all your active and pending uploads natively in a secure, React-based administration dashboard."
        />
        <FeatureCard 
          icon="🌐" 
          title="Edge Ready" 
          description="Built on Next.js App Router for blistering fast, SEO-optimized page loads anywhere in the world."
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string, title: string, description: string }) {
  return (
    <div style={{
      background: 'var(--surface)',
      padding: '32px',
      borderRadius: '16px',
      border: '1px solid var(--border)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{ fontSize: '32px', marginBottom: '16px' }}>{icon}</div>
      <h3 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--foreground)', marginBottom: '12px' }}>{title}</h3>
      <p style={{ color: '#64748b', lineHeight: 1.6 }}>{description}</p>
    </div>
  )
}
