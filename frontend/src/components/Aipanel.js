import React, { useState } from "react";

// ─────────────────────────────────────────
// AIPanel Component
// Props: { file } → pass the selected file object
// ─────────────────────────────────────────

const securityColors = {
  High: { bg: "#ffe5e5", color: "#cc0000", label: "🔴 High Risk" },
  Medium: { bg: "#fff3cd", color: "#856404", label: "🟡 Medium Risk" },
  Safe: { bg: "#e6f4ea", color: "#2d6a4f", label: "🟢 Safe" },
};

export default function AIPanel({ file, token }) {
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runAIAnalysis() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fileId: file._id,
          textContent: "", // pass actual text if you extract it
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Analysis failed");
      setAiData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const security = aiData
    ? securityColors[aiData.securityLevel] || securityColors["Safe"]
    : null;

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>🤖 AI Analysis</h3>
      <p style={styles.fileName}>{file?.fileName}</p>

      {/* Run Button */}
      <button onClick={runAIAnalysis} disabled={loading} style={styles.button}>
        {loading ? "Analyzing..." : "Run AI Analysis"}
      </button>

      {error && <p style={styles.error}>{error}</p>}

      {/* Results */}
      {aiData && (
        <div style={styles.results}>

          {/* Summary */}
          <div style={styles.section}>
            <span style={styles.label}>📄 Summary</span>
            <p style={styles.value}>{aiData.summary}</p>
          </div>

          {/* Security Level */}
          <div style={styles.section}>
            <span style={styles.label}>🔐 Security Level</span>
            <div
              style={{
                ...styles.badge,
                background: security.bg,
                color: security.color,
              }}
            >
              {security.label}
            </div>
            <p style={styles.reason}>{aiData.securityReason}</p>
          </div>

          {/* Tags */}
          <div style={styles.section}>
            <span style={styles.label}>🏷️ Tags</span>
            <div style={styles.tagContainer}>
              {aiData.tags.map((tag) => (
                <span key={tag} style={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Suggested Name */}
          {aiData.suggestedName !== file?.fileName && (
            <div style={styles.section}>
              <span style={styles.label}>✏️ Suggested Name</span>
              <p style={styles.value}>{aiData.suggestedName}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// Styles
// ─────────────────────────────────────────
const styles = {
  panel: {
    background: "#ffffff",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "20px",
    maxWidth: "420px",
    fontFamily: "Inter, sans-serif",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "4px",
    color: "#1a1a2e",
  },
  fileName: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "14px",
  },
  button: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    width: "100%",
    marginBottom: "16px",
  },
  error: {
    color: "#cc0000",
    fontSize: "13px",
  },
  results: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  section: {
    borderTop: "1px solid #f0f0f0",
    paddingTop: "12px",
  },
  label: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    display: "block",
    marginBottom: "6px",
  },
  value: {
    fontSize: "14px",
    color: "#333",
    margin: 0,
    lineHeight: "1.5",
  },
  badge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "6px",
  },
  reason: {
    fontSize: "13px",
    color: "#555",
    margin: 0,
  },
  tagContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },
  tag: {
    background: "#f0f0ff",
    color: "#4f46e5",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
  },
};