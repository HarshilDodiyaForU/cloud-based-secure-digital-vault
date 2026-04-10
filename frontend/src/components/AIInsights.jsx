// import { useEffect, useState } from "react";

// export default function AIInsights({ token, selectedFile }) {

// // ─────────────────────────────────────────
// // 1. SUMMARIZER (HuggingFace)
// // ─────────────────────────────────────────
// async function generateSummary(text) {
//   if (!text || text.trim().length < 50) {
//     return "No summary available.";
//   }

//   const input = text.slice(0, 1000);

//   try {
//     const response = await fetch(
//       `https://api-inference.huggingface.co/models/${HF_MODEL}`,
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${HF_API_KEY}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ inputs: input }),
//       }
//     );

//     const result = await response.json();

//     // Model still loading → retry once after 5s
//     if (result.error && result.error.includes("loading")) {
//       await new Promise((res) => setTimeout(res, 5000));
//       return generateSummary(text);
//     }

//     if (result[0]?.summary_text) return result[0].summary_text;

//     return "Summary could not be generated.";
//   } catch (err) {
//     console.error("Summarizer error:", err.message);
//     return "Summary unavailable.";
//   }
// }

// // ─────────────────────────────────────────
// // 2. SECURITY ANALYZER (Rule-based)
// // ─────────────────────────────────────────
// function analyzeSecurity(text) {
//   if (!text) {
//     return { securityLevel: "Safe", securityReason: "No content to analyze." };
//   }

//   const highPatterns = [
//     /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
//     /\bpassword\s*[=:]\s*\S+/i,
//     /\bpin\s*[=:]\s*\d{4,6}/i,
//     /\bssn\b|\bsocial security\b/i,
//     /\bcvv\b/i,
//   ];

//   const mediumPatterns = [
//     /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}\b/,
//     /\bphone\b|\bmobile\b|\bcontact\b/i,
//     /\baddress\b|\blocation\b/i,
//     /\bdate of birth\b|\bdob\b/i,
//   ];

//   for (const pattern of highPatterns) {
//     if (pattern.test(text)) {
//       return {
//         securityLevel: "High",
//         securityReason: "Contains sensitive data like passwords, card numbers, or SSN.",
//       };
//     }
//   }

//   for (const pattern of mediumPatterns) {
//     if (pattern.test(text)) {
//       return {
//         securityLevel: "Medium",
//         securityReason: "Contains personal info like email, phone, or address.",
//       };
//     }
//   }

//   return { securityLevel: "Safe", securityReason: "No sensitive information detected." };
// }

// // ─────────────────────────────────────────
// // 3. SMART TAGS (Rule-based)
// // ─────────────────────────────────────────
// function generateTags(text, fileName) {
//   const tags = [];
//   const content = (text + " " + fileName).toLowerCase();

//   const tagRules = {
//     finance:   ["invoice", "payment", "billing", "bank", "transaction", "salary"],
//     security:  ["password", "credentials", "secret", "private", "key"],
//     career:    ["resume", "cv", "job", "experience", "internship"],
//     education: ["assignment", "notes", "exam", "study", "lecture"],
//     legal:     ["contract", "agreement", "terms", "policy", "legal"],
//     medical:   ["prescription", "diagnosis", "doctor", "hospital", "report"],
//     personal:  ["address", "phone", "email", "contact", "dob"],
//   };

//   for (const [tag, keywords] of Object.entries(tagRules)) {
//     if (keywords.some((kw) => content.includes(kw))) {
//       tags.push(tag);
//     }
//   }

//   if (tags.length === 0) tags.push("general");
//   return tags;
// }

// // ─────────────────────────────────────────
// // 4. AUTO RENAME (Rule-based)
// // ─────────────────────────────────────────
// function autoRename(fileName, text) {
//   const content = (text + " " + fileName).toLowerCase();

//   const rules = [
//     { keywords: ["invoice", "billing", "payment"], name: "Invoice Document" },
//     { keywords: ["resume", "cv"],                  name: "Resume" },
//     { keywords: ["bank", "transaction", "account"],name: "Bank Document" },
//     { keywords: ["contract", "agreement"],         name: "Contract" },
//     { keywords: ["notes", "lecture", "study"],     name: "Study Notes" },
//     { keywords: ["prescription", "doctor"],        name: "Medical Record" },
//     { keywords: ["assignment", "homework"],        name: "Assignment" },
//     { keywords: ["report", "analysis"],            name: "Report" },
//   ];

//   for (const rule of rules) {
//     if (rule.keywords.some((kw) => content.includes(kw))) {
//       return rule.name;
//     }
//   }

//   return fileName;
// }

// // ─────────────────────────────────────────
// // 5. DUPLICATE CHECKER
// // ─────────────────────────────────────────
// function checkDuplicate(newFile, existingFiles) {
//   const duplicate = existingFiles.find(
//     (f) => f.fileName === newFile.fileName && f.fileSize === newFile.fileSize
//   );

//   if (duplicate) {
//     return {
//       isDuplicate: true,
//       message: `"${newFile.fileName}" already exists with the same size.`,
//       existingFileId: duplicate._id,
//     };
//   }

//   return { isDuplicate: false };
// }

// // ─────────────────────────────────────────
// // 6. AI FILE RISK SCORE (0-100)
// // ─────────────────────────────────────────
// function calculateRiskScore(text, fileName) {
//   let score = 0;
//   const content = (text + " " + fileName).toLowerCase();

//   // High risk patterns → +25 each
//   const highPatterns = [
//     /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
//     /\bpassword\s*[=:]\s*\S+/i,
//     /\bpin\s*[=:]\s*\d{4,6}/i,
//     /\bssn\b|\bsocial security\b/i,
//     /\bcvv\b/i,
//   ];

//   // Medium risk patterns → +15 each
//   const mediumPatterns = [
//     /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}\b/,
//     /\bphone\b|\bmobile\b/i,
//     /\baddress\b|\blocation\b/i,
//     /\bdate of birth\b|\bdob\b/i,
//   ];

//   // Low risk keywords → +5 each
//   const lowKeywords = ["bank", "invoice", "salary", "contract", "private", "confidential"];

//   for (const pattern of highPatterns) {
//     if (pattern.test(text)) score += 25;
//   }
//   for (const pattern of mediumPatterns) {
//     if (pattern.test(text)) score += 15;
//   }
//   for (const kw of lowKeywords) {
//     if (content.includes(kw)) score += 5;
//   }

//   return Math.min(score, 100); // cap at 100
// }

// // ─────────────────────────────────────────
// // 7. AI KEYWORD EXTRACTOR
// // ─────────────────────────────────────────
// function extractKeywords(text) {
//   if (!text || text.trim().length < 10) return [];

//   // Remove common stop words
//   const stopWords = new Set([
//     "the","a","an","and","or","but","in","on","at","to","for",
//     "of","with","by","from","is","was","are","were","be","been",
//     "this","that","it","its","as","not","have","has","had","will",
//     "would","could","should","may","can","do","does","did","your",
//     "our","their","we","you","they","he","she","i","my","his","her",
//     "please","also","only","any","all","each","more","than","just",
//     "about","into","after","before","during","between","above","below",
//   ]);

//   const words = text
//     .toLowerCase()
//     .replace(/[^a-z\s]/g, " ")   // remove punctuation
//     .split(/\s+/)
//     .filter((w) => w.length > 3 && !stopWords.has(w));

//   // Count frequency
//   const freq = {};
//   for (const word of words) {
//     freq[word] = (freq[word] || 0) + 1;
//   }

//   // Sort by frequency, return top 6
//   return Object.entries(freq)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 6)
//     .map(([word]) => word);
// }

// // ─────────────────────────────────────────
// // 8. AI FILE EXPIRY SUGGESTER
// // ─────────────────────────────────────────
// function suggestExpiry(securityLevel) {
//   switch (securityLevel) {
//     case "High":
//       return { days: 0, hours: 1, label: "1 hour", reason: "High risk file — short expiry recommended" };
//     case "Medium":
//       return { days: 1, hours: 0, label: "1 day", reason: "Contains personal info — 1 day expiry recommended" };
//     case "Safe":
//     default:
//       return { days: 7, hours: 0, label: "7 days", reason: "Safe file — 7 day expiry is fine" };
//   }
// }

// // ─────────────────────────────────────────
// // 9. AI STORAGE INSIGHTS
// // ─────────────────────────────────────────
// function generateStorageInsights(files) {
//   if (!files || files.length === 0) {
//     return { insights: ["No files uploaded yet."], tagBreakdown: {}, riskBreakdown: {} };
//   }

//   const total = files.length;

//   // Risk breakdown
//   const riskBreakdown = { High: 0, Medium: 0, Safe: 0 };
//   for (const f of files) {
//     const level = f.securityLevel || "Safe";
//     riskBreakdown[level] = (riskBreakdown[level] || 0) + 1;
//   }

//   // Tag breakdown
//   const tagBreakdown = {};
//   for (const f of files) {
//     for (const tag of f.tags || []) {
//       tagBreakdown[tag] = (tagBreakdown[tag] || 0) + 1;
//     }
//   }

//   // Top tag
//   const topTag = Object.entries(tagBreakdown).sort((a, b) => b[1] - a[1])[0];

//   // Build insight messages
//   const insights = [];

//   if (riskBreakdown.High > 0) {
//     insights.push(`⚠️ ${riskBreakdown.High} file${riskBreakdown.High > 1 ? "s" : ""} are HIGH risk — review them.`);
//   }
//   if (riskBreakdown.Medium > 0) {
//     insights.push(`🟡 ${riskBreakdown.Medium} file${riskBreakdown.Medium > 1 ? "s" : ""} contain personal information.`);
//   }
//   if (riskBreakdown.Safe > 0) {
//     insights.push(`✅ ${riskBreakdown.Safe} file${riskBreakdown.Safe > 1 ? "s" : ""} are safe with no sensitive data.`);
//   }
//   if (topTag) {
//     const pct = Math.round((topTag[1] / total) * 100);
//     insights.push(`📁 ${pct}% of your files are ${topTag[0]}-related.`);
//   }

//   const totalSize = files.reduce((acc, f) => acc + (f.fileSize || 0), 0);
//   insights.push(`💾 Total storage used: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);

//   return { insights, tagBreakdown, riskBreakdown };
// }

// // ─────────────────────────────────────────
// // 10. AI SECURITY REPORT
// // ─────────────────────────────────────────
// function generateSecurityReport(files) {
//   if (!files || files.length === 0) {
//     return { report: "No files to analyze.", score: 0, grade: "N/A" };
//   }

//   const total   = files.length;
//   const high    = files.filter((f) => f.securityLevel === "High").length;
//   const medium  = files.filter((f) => f.securityLevel === "Medium").length;
//   const safe    = files.filter((f) => f.securityLevel === "Safe").length;

//   // Overall vault score (higher = safer)
//   const rawScore  = ((safe * 100) + (medium * 50) + (high * 0)) / total;
//   const score     = Math.round(rawScore);

//   const grade =
//     score >= 80 ? "A" :
//     score >= 60 ? "B" :
//     score >= 40 ? "C" : "D";

//   const highFiles   = files.filter((f) => f.securityLevel === "High").map((f) => f.fileName);
//   const mediumFiles = files.filter((f) => f.securityLevel === "Medium").map((f) => f.fileName);

//   const recommendations = [];
//   if (high > 0)   recommendations.push(`Review and restrict access to ${high} high-risk file(s).`);
//   if (medium > 0) recommendations.push(`${medium} file(s) contain personal info — share carefully.`);
//   if (safe === total) recommendations.push("All files are safe. No action needed.");

//   return {
//     score,
//     grade,
//     total,
//     high,
//     medium,
//     safe,
//     highFiles,
//     mediumFiles,
//     recommendations,
//   };
// }

// // ─────────────────────────────────────────
// // 11. AI SMART NOTIFICATIONS
// // ─────────────────────────────────────────
// function generateNotifications(files, shareLinks) {
//   const notifications = [];
//   const now = new Date();

//   // Check share links expiring within 2 hours
//   for (const share of shareLinks || []) {
//     const diff    = new Date(share.expiresAt) - now;
//     const hours   = diff / (1000 * 60 * 60);
//     const expired = diff <= 0;

//     if (expired) {
//       notifications.push({
//         type:    "warning",
//         message: `Share link for "${share.file?.fileName}" has expired.`,
//       });
//     } else if (hours <= 2) {
//       notifications.push({
//         type:    "alert",
//         message: `Share link for "${share.file?.fileName}" expires in ${Math.round(hours * 60)} minutes.`,
//       });
//     }
//   }

//   // Check high risk files that have active share links
//   for (const share of shareLinks || []) {
//     const diff = new Date(share.expiresAt) - now;
//     if (diff > 0 && share.file?.securityLevel === "High") {
//       notifications.push({
//         type:    "danger",
//         message: `⚠️ "${share.file?.fileName}" is HIGH risk and is currently shared!`,
//       });
//     }
//   }

//   // General insights
//   const highRiskFiles = (files || []).filter((f) => f.securityLevel === "High");
//   if (highRiskFiles.length > 0) {
//     notifications.push({
//       type:    "info",
//       message: `You have ${highRiskFiles.length} high-risk file(s) in your vault.`,
//     });
//   }

//   return notifications;
// }

// module.exports = {
//   generateSummary,
//   analyzeSecurity,
//   generateTags,
//   autoRename,
//   checkDuplicate,
//   calculateRiskScore,
//   extractKeywords,
//   suggestExpiry,
//   generateStorageInsights,
//   generateSecurityReport,
//   generateNotifications,
// };

import { useEffect, useState } from "react";

export default function AIInsights({ token, selectedFile }) {
  const [report, setReport]        = useState(null);
  const [insights, setInsights]    = useState(null);
  const [notifications, setNotifs] = useState([]);
  const [fileData, setFileData]    = useState(null);
  const [activeTab, setActiveTab]  = useState("report");
  const [loading, setLoading]      = useState(false);

  useEffect(() => {
    fetchAll();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedFile) fetchFileInsights(selectedFile._id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFile]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [repRes, insRes, notifRes] = await Promise.all([
        fetch("http://localhost:5000/api/insights/report",        { headers }),
        fetch("http://localhost:5000/api/insights/storage",       { headers }),
        fetch("http://localhost:5000/api/insights/notifications", { headers }),
      ]);
      setReport(await repRes.json());
      setInsights(await insRes.json());
      setNotifs(await notifRes.json());
    } catch (err) {
      console.error("Insights fetch error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchFileInsights = async (fileId) => {
    try {
      const res  = await fetch(`http://localhost:5000/api/insights/file/${fileId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setFileData(data);
      setActiveTab("file");
    } catch (err) {
      console.error("File insights error:", err.message);
    }
  };

  const gradeColor = { A: "#2d6a4f", B: "#4f46e5", C: "#856404", D: "#cc0000" };

  const notifColors = {
    danger:  { bg: "#ffe5e5", color: "#cc0000", icon: "🔴" },
    alert:   { bg: "#fff3cd", color: "#856404", icon: "🟡" },
    warning: { bg: "#fff3cd", color: "#856404", icon: "⚠️" },
    info:    { bg: "#e8f4fd", color: "#1565c0", icon: "ℹ️" },
  };

  if (loading) return (
    <div style={s.panel}>
      <p style={{ color: "#888", fontSize: "13px" }}>Loading AI insights...</p>
    </div>
  );

  return (
    <div style={s.panel}>

      {/* HEADER */}
      <h3 style={s.title}>🧠 AI Insights</h3>

      {/* NOTIFICATIONS */}
      {notifications.length > 0 && (
        <div style={{ marginBottom: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {notifications.slice(0, 3).map((n, i) => {
            const c = notifColors[n.type] || notifColors.info;
            return (
              <div key={i} style={{
                background: c.bg, color: c.color,
                padding: "8px 12px", borderRadius: "8px",
                fontSize: "12px", fontWeight: 500,
              }}>
                {c.icon} {n.message}
              </div>
            );
          })}
        </div>
      )}

      {/* TABS */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "14px", flexWrap: "wrap" }}>
        {["report", "insights", "file"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "5px 12px", borderRadius: "8px", border: "none",
              fontSize: "12px", fontWeight: 600, cursor: "pointer",
              background: activeTab === tab ? "#4f46e5" : "#f0f0ff",
              color:      activeTab === tab ? "#fff"    : "#4f46e5",
            }}
          >
            {tab === "report"   ? "📊 Report"  : ""}
            {tab === "insights" ? "💡 Storage" : ""}
            {tab === "file"     ? "🔍 File"    : ""}
          </button>
        ))}
      </div>

      {/* TAB: SECURITY REPORT */}
      {activeTab === "report" && report && (
        <div>
          <div style={{ textAlign: "center", marginBottom: "14px" }}>
            <div style={{
              width: "70px", height: "70px", borderRadius: "50%",
              background: "#eef2ff", margin: "0 auto 8px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "24px", fontWeight: 800,
              color: gradeColor[report.grade] || "#333",
            }}>
              {report.grade}
            </div>
            <p style={{ fontSize: "13px", color: "#888" }}>
              Vault Security Score: {report.score}/100
            </p>
          </div>

          {/* Score bar */}
          <div style={{ background: "#f0f0f0", borderRadius: "8px", height: "8px", marginBottom: "14px" }}>
            <div style={{
              width: `${report.score}%`, height: "100%", borderRadius: "8px",
              background: report.score >= 80 ? "#2d6a4f" : report.score >= 50 ? "#4f46e5" : "#cc0000",
            }} />
          </div>

          {/* Breakdown */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
            {[
              { label: "High",   count: report.high,   bg: "#ffe5e5", color: "#cc0000" },
              { label: "Medium", count: report.medium, bg: "#fff3cd", color: "#856404" },
              { label: "Safe",   count: report.safe,   bg: "#e6f4ea", color: "#2d6a4f" },
            ].map((item) => (
              <div key={item.label} style={{
                flex: 1, background: item.bg, color: item.color,
                borderRadius: "10px", padding: "10px", textAlign: "center",
              }}>
                <p style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>{item.count}</p>
                <p style={{ fontSize: "11px", margin: 0 }}>{item.label}</p>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          {report.recommendations?.length > 0 && (
            <div>
              <p style={s.label}>💡 Recommendations</p>
              {report.recommendations.map((r, i) => (
                <p key={i} style={{ fontSize: "12px", color: "#555", marginBottom: "4px" }}>• {r}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: STORAGE INSIGHTS */}
      {activeTab === "insights" && insights && (
        <div>
          <p style={s.label}>📊 Insights</p>
          {insights.insights?.map((msg, i) => (
            <div key={i} style={{
              background: "#f8f9ff", borderRadius: "8px",
              padding: "8px 12px", marginBottom: "6px",
              fontSize: "13px", color: "#333",
            }}>
              {msg}
            </div>
          ))}

          {Object.keys(insights.tagBreakdown || {}).length > 0 && (
            <div style={{ marginTop: "12px" }}>
              <p style={s.label}>🏷️ File Categories</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {Object.entries(insights.tagBreakdown).map(([tag, count]) => (
                  <span key={tag} style={{
                    background: "#eef2ff", color: "#4f46e5",
                    padding: "4px 10px", borderRadius: "12px",
                    fontSize: "12px", fontWeight: 600,
                  }}>
                    {tag} ({count})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: FILE INSIGHTS */}
      {activeTab === "file" && (
        <div>
          {!selectedFile ? (
            <p style={{ fontSize: "13px", color: "#888" }}>
              Click any file row to see its AI insights.
            </p>
          ) : fileData ? (
            <div>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "#333", marginBottom: "12px" }}>
                {selectedFile.fileName}
              </p>

              {/* Risk Score */}
              <p style={s.label}>⚡ Risk Score</p>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ background: "#f0f0f0", borderRadius: "8px", height: "10px", flex: 1 }}>
                  <div style={{
                    width: `${fileData.riskScore}%`, height: "100%", borderRadius: "8px",
                    background: fileData.riskScore >= 70 ? "#cc0000" : fileData.riskScore >= 40 ? "#f59e0b" : "#2d6a4f",
                  }} />
                </div>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#333" }}>
                  {fileData.riskScore}/100
                </span>
              </div>

              {/* Keywords */}
              {fileData.keywords?.length > 0 && (
                <div style={{ marginBottom: "12px" }}>
                  <p style={s.label}>🔑 Keywords</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {fileData.keywords.map((kw) => (
                      <span key={kw} style={{
                        background: "#f0f0ff", color: "#4f46e5",
                        padding: "3px 10px", borderRadius: "12px",
                        fontSize: "12px", fontWeight: 600,
                      }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Expiry Suggestion */}
              <div>
                <p style={s.label}>⏱ Suggested Share Expiry</p>
                <div style={{ background: "#f8f9ff", borderRadius: "8px", padding: "10px 12px" }}>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "#4f46e5", margin: 0 }}>
                    {fileData.expiry?.label}
                  </p>
                  <p style={{ fontSize: "12px", color: "#888", margin: "2px 0 0" }}>
                    {fileData.expiry?.reason}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            <p style={{ fontSize: "13px", color: "#888" }}>Loading file insights...</p>
          )}
        </div>
      )}

    </div>
  );
}

const s = {
  panel: {
    background: "#fff", borderRadius: "14px",
    padding: "18px", width: "300px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    fontFamily: "Inter, sans-serif",
    height: "fit-content",
    position: "sticky", top: "24px",
  },
  title: {
    fontSize: "16px", fontWeight: 700,
    color: "#1a1a2e", marginBottom: "14px",
  },
  label: {
    fontSize: "11px", fontWeight: 700,
    color: "#aaa", textTransform: "uppercase",
    letterSpacing: "0.05em", marginBottom: "6px",
  },
};