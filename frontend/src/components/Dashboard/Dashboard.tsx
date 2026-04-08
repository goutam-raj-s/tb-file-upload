"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "../../utils/axiosConfig";
import { formatBytes } from "../../utils/uploadHelpers";

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/files");
      setFiles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
    const interval = setInterval(fetchFiles, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this file?")) return;
    try {
      await api.delete(`/files/${id}`);
      fetchFiles();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const handleRename = async (id: string, currentName: string) => {
    const newName = prompt("Enter new file name:", currentName);
    if (!newName || newName === currentName) return;
    try {
      await api.put(`/files/${id}/rename`, { newName });
      fetchFiles();
    } catch (err) {
      alert("Failed to rename");
    }
  };

  return (
    <div style={{ padding: "60px 20px", maxWidth: 1000, margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
        <h1 style={{ fontSize: "32px", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.5px" }}>My Dashboard</h1>
        <button onClick={onLogout} style={{ 
          padding: "10px 20px", 
          borderRadius: "8px", 
          border: "1px solid var(--border)", 
          background: "var(--surface)", 
          color: "var(--foreground)",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
        }}>
          Logout
        </button>
      </div>

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        background: "var(--surface)",
        padding: "24px 32px",
        borderRadius: "16px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        border: "1px solid var(--border)",
        marginBottom: 32
      }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "4px" }}>Ready to share?</h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>Upload a new file to securely store and handle vast chunks.</p>
        </div>
        <Link href="/upload" style={{
          background: "var(--primary)",
          color: "white",
          padding: "12px 24px",
          borderRadius: "8px",
          fontWeight: 600,
          boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease"
        }}>
          + New Upload
        </Link>
      </div>

      <div style={{
        background: "var(--surface)",
        borderRadius: "16px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        border: "1px solid var(--border)",
        overflow: "hidden"
      }}>
        <div style={{ padding: "24px", borderBottom: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "18px", fontWeight: 600 }}>My Uploaded Files</h3>
        </div>

        {loading && files.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>Loading files...</div>
        ) : files.length === 0 ? (
          <div style={{ padding: "60px 40px", textAlign: "center", color: "#64748b", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 40 }}>📁</div>
            <p style={{ fontSize: "16px" }}>No files uploaded yet. Start by creating a new upload!</p>
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc", textAlign: "left", fontSize: "14px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                <th style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>File Name</th>
                <th style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>Size</th>
                <th style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>Uploaded On</th>
                <th style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>Time Taken</th>
                <th style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map(file => (
                <tr key={file._id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "20px 24px", fontWeight: 500, color: "var(--foreground)" }}>{file.fileName}</td>
                  <td style={{ padding: "20px 24px", color: "#64748b" }}>{formatBytes(file.fileSize)}</td>
                  <td style={{ padding: "20px 24px", color: "#64748b" }}>{new Date(file.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: "20px 24px", color: "#64748b" }}>
                    {file.status === 'completed' && file.createdAt && file.updatedAt 
                      ? `${((new Date(file.updatedAt).getTime() - new Date(file.createdAt).getTime()) / 1000).toFixed(1)}s` 
                      : (file.status === 'aborted' ? 'Aborted' : 'In Progress')}
                  </td>
                  <td style={{ padding: "20px 24px", display: "flex", gap: "10px", justifyContent: "center" }}>
                    <button onClick={() => handleRename(file._id, file.fileName)} style={{ 
                      padding: "8px 16px", 
                      border: "1px solid var(--border)", 
                      background: "white",
                      borderRadius: "6px", 
                      cursor: "pointer",
                      fontWeight: 500,
                      color: "var(--foreground)"
                    }}>
                      Rename
                    </button>
                    <button onClick={() => handleDelete(file._id)} style={{ 
                      padding: "8px 16px", 
                      background: "#fee2e2", 
                      color: "#dc2626", 
                      border: "none", 
                      borderRadius: "6px", 
                      cursor: "pointer",
                      fontWeight: 600
                    }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
