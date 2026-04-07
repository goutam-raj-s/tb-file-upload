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
    <div style={{ maxWidth: 400, margin: "auto", padding: "40px 20px", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Welcome Back</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      
      {step === 1 && (
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc" }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc" }}
            required
          />
          <button type="submit" style={{ padding: 10, background: "#0070f3", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" }}>
            Get OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <p style={{ textAlign: "center", margin: 0, fontSize: 14 }}>Enter OTP sent to your email.</p>
          <input
            type="text"
            placeholder="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc", textAlign: "center", letterSpacing: 4 }}
            required
          />
          <button type="submit" style={{ padding: 10, background: "#0070f3", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer" }}>
            Verify & Proceed
          </button>
        </form>
      )}
    </div>
  );
}
