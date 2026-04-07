"use client";

import { useState, useEffect } from "react";
import api from "../../utils/axiosConfig";
import UploadForm from "../Upload/UploadForm";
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
    
    // Poll every 10 seconds to catch new completed uploads nicely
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
    <div style={{ padding: "40px 20px", maxWidth: 1000, margin: "auto", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
        <h2>My Dashboard</h2>
        <button onClick={onLogout} style={{ padding: "8px 16px", borderRadius: 5, border: "1px solid #ccc", background: "transparent", cursor: "pointer" }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: 40 }}>
        <UploadForm />
      </div>

      <h3>My Uploaded Files</h3>
      {loading && files.length === 0 ? (
        <p>Loading files...</p>
      ) : files.length === 0 ? (
        <p>No files uploaded yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
          <thead>
            <tr style={{ background: "#f5f5f5", textAlign: "left" }}>
              <th style={{ padding: 12, borderBottom: "1px solid #ddd" }}>File Name</th>
              <th style={{ padding: 12, borderBottom: "1px solid #ddd" }}>Size</th>
              <th style={{ padding: 12, borderBottom: "1px solid #ddd" }}>Uploaded On</th>
              <th style={{ padding: 12, borderBottom: "1px solid #ddd", textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map(file => (
              <tr key={file._id} style={{ borderBottom: "1px solid #eaeaea" }}>
                <td style={{ padding: 12 }}>{file.fileName}</td>
                <td style={{ padding: 12 }}>{formatBytes(file.fileSize)}</td>
                <td style={{ padding: 12, color: "#666" }}>{new Date(file.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: 12, display: "flex", gap: 10, justifyContent: "center" }}>
                  <button onClick={() => handleRename(file._id, file.fileName)} style={{ padding: "6px 12px", border: "1px solid #ccc", borderRadius: 4, cursor: "pointer" }}>
                    Rename
                  </button>
                  <button onClick={() => handleDelete(file._id)} style={{ padding: "6px 12px", background: "#ff4d4f", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
