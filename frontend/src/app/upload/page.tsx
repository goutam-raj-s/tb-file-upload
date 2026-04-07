"use client";

import UploadForm from '../../components/Upload/UploadForm';
import Link from 'next/link';

export default function UploadPage() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
      <div style={{ marginBottom: "24px" }}>
        <Link href="/" style={{ 
          display: "inline-flex", 
          alignItems: "center", 
          gap: "8px",
          color: "var(--primary)",
          fontWeight: 600,
          background: "var(--surface)",
          padding: "8px 16px",
          borderRadius: "8px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>
          ← Back to Dashboard
        </Link>
      </div>
      
      <div style={{
        background: "var(--surface)",
        padding: "32px",
        borderRadius: "16px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        border: "1px solid var(--border)"
      }}>
        <h1 style={{ marginBottom: "24px", color: "var(--foreground)", fontSize: "24px" }}>Upload a File</h1>
        <UploadForm />
      </div>
    </div>
  );
}
