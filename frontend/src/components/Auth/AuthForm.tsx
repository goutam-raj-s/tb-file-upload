"use client";

import { useState } from "react";
import api from "../../utils/axiosConfig";

export default function AuthForm({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("test@testor.com");
  const [password, setPassword] = useState("testor");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setStep(2);
      if (data.testOtp) {
        setOtp(data.testOtp);
      }
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/verify-otp", { email, otp });
      localStorage.setItem("token", data.token);
      onLogin();
    } catch (err: any) {
      setError(err.response?.data?.error || "Verification failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--background)", padding: "20px" }}>
      <div style={{ 
        width: "100%", 
        maxWidth: 420, 
        background: "var(--surface)", 
        padding: "40px", 
        borderRadius: "16px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        border: "1px solid var(--border)",
        fontFamily: "Inter, sans-serif" 
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>☁️</div>
          <h2 style={{ fontSize: "24px", fontWeight: 700, color: "var(--foreground)" }}>Welcome Back</h2>
          <p style={{ color: "#64748b", marginTop: 8, fontSize: "15px" }}>Sign in to manage your uploads</p>
        </div>
        
        {error && <div style={{ background: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "8px", textAlign: "center", marginBottom: "20px", fontSize: "14px", fontWeight: 500 }}>{error}</div>}
        
        {step === 1 && (
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "var(--foreground)" }}>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border)", background: "#f8fafc", fontSize: "15px", outline: "none", transition: "border 0.2s ease" }}
                required
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "8px", color: "var(--foreground)" }}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: "1px solid var(--border)", background: "#f8fafc", fontSize: "15px", outline: "none", transition: "border 0.2s ease" }}
                required
              />
            </div>
            <button type="submit" style={{ width: "100%", marginTop: "8px", padding: "14px", background: "var(--primary)", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "15px", boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)" }}>
              Continue with Email
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <p style={{ textAlign: "center", margin: 0, fontSize: 15, color: "#64748b" }}>We've sent a 6-digit code to your email.</p>
            <div>
              <input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={{ width: "100%", padding: "16px", borderRadius: "8px", border: "2px solid var(--primary)", background: "transparent", textAlign: "center", letterSpacing: 8, fontSize: "24px", fontWeight: 600, outline: "none" }}
                required
              />
            </div>
            <button type="submit" style={{ width: "100%", padding: "14px", background: "var(--foreground)", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "15px" }}>
              Verify & Proceed
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
