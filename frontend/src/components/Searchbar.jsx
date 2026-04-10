import React, { useState } from "react";

// ─────────────────────────────────────────
// SearchBar Component
// Props: { token, onResults }
// onResults → callback to pass results to parent
// ─────────────────────────────────────────

export default function SearchBar({ token, onResults }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/ai/search?q=${encodeURIComponent(query)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      onResults(data.results || []);
    } catch (err) {
      console.error("Search failed:", err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Search files by name, tag, summary..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        style={styles.input}
      />
      <button onClick={handleSearch} disabled={loading} style={styles.button}>
        {loading ? "..." : "🔍 Search"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
};