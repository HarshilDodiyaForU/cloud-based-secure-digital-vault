// import { useEffect, useState } from "react";
// import Sidebar from "../components/Sidebar";
// import { useNavigate } from "react-router-dom";
// import { isAuthenticated } from "../utils/auth";
// import { decryptData, encryptData } from "../utils/encryption";
// import { Pie } from "react-chartjs-2";
// import axios from "axios";
// import Loader from "../components/Loader";
// import  Searchbar from "../components/Searchbar";
// import Duplicate from "../components/DuplicateChecker";
// import Airpanel from "../components/Airpanel";


// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend
// } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend);

// function Dashboard() {

//   const navigate = useNavigate();
//   const [files, setFiles] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [password, setPassword] = useState("");
//   const [shareData, setShareData] = useState(null);
//   const [showToast, setShowToast] = useState(false);
//   const [expiryDays, setExpiryDays] = useState(1);
//   const [aiData, setAiData] = useState(null);
//   const [summaryData, setSummaryData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [chatFile, setChatFile] = useState(null);
// const [chatQuestion, setChatQuestion] = useState("");
// const [chatAnswer, setChatAnswer] = useState("");
// const [chatMessages, setChatMessages] = useState([]);
// const [chatInput, setChatInput] = useState("");
// const [chatLoading, setChatLoading] = useState(false);
//   const askAI = async (content, question) => {
//   const res = await fetch("http://localhost:5000/api/ai/chat", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ content, question })
//   });

//   const data = await res.json();
//   return data.answer;
// };
//   const [analytics, setAnalytics] = useState({
//     totalFiles: 0,
//     totalStorage: 0
//   });
//   const userEmail = localStorage.getItem("userEmail") || "User";
//   const userName = userEmail.split("@")[0];

//   useEffect(() => {
//   const token = localStorage.getItem("token");

//   if (!token) {
//     navigate("/");
//     return;
//   }

//   fetchFiles();
//   fetchAnalytics();
// }, [navigate]);

//   // ================= FETCH =================

//   const fetchAnalytics = async () => {
//     const token = localStorage.getItem("token");

//     const res = await axios.get(
//       "http://localhost:5000/api/files/analytics/summary",
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     setAnalytics(res.data);
//   };

//   const fetchFiles = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     console.log("TOKEN:", token); // 🔍 DEBUG

//     const res = await axios.get(
//       "http://localhost:5000/api/files",
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     console.log("FILES RESPONSE:", res.data); // 🔍 DEBUG


// setFiles(res.data);
// setLoading(false);

//   } catch (err) {
//     console.error("FETCH ERROR:", err.response?.data || err.message);
//   }
// };

//   // ================= UPLOAD =================

//   const handleUpload = async () => {
//     if (!selectedFile || !password) {
//       alert("Select file + password");
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = async () => {
//       const encrypted = encryptData(reader.result, password);

//       const token = localStorage.getItem("token");
//       await fetch("http://localhost:5000/api/files/upload", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${token}`,
//   },
//   body: JSON.stringify({
//     fileName: selectedFile.name,
//     fileSize: selectedFile.size,
//     s3Key: selectedFile.name,
//   }),
// });

//       fetchFiles();
//       fetchAnalytics();
//       alert("Uploaded ✅");
//     };

//     reader.readAsDataURL(selectedFile);
//   };

//   // ================= ACTIONS =================

//   const handleDelete = async (id) => {
//     const token = localStorage.getItem("token");

//     await fetch(`http://localhost:5000/api/files/${id}`, {
//       method: "DELETE",
//       headers: { Authorization: `Bearer ${token}` }
//     });

//     fetchFiles();
//     fetchAnalytics();
//   };

//   const handleDownload = async (file) => {

//   const password = prompt("Enter password");
//   if (!password) return;

//   const token = localStorage.getItem("token");

//   try {

//     // ✅ STEP 1: GET ENCRYPTED DATA FROM BACKEND
//     const res = await fetch(
//       `http://localhost:5000/api/files/${file._id}/download`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     const data = await res.json();

//     console.log("DOWNLOAD DATA:", data);

//     // ✅ STEP 2: DECRYPT
//     const decrypted = decryptData(
//       data.encryptedData,
//       password,
//       data.salt,
//       data.iv
//     );

//     if (!decrypted) {
//       alert("Wrong password ❌");
//       return;
//     }

//     // ✅ STEP 3: DOWNLOAD
//     const a = document.createElement("a");
//     a.href = decrypted;
//     a.download = data.fileName;
//     a.click();

//   } catch (err) {
//     console.error(err);
//     alert("Download failed");
//   }
// };

//   const handleGenerateLink = async (file) => {

//   console.log("FILE RECEIVED:", file);

//   // 🔥 Extract ID safely
//   const fileId = file?._id || file?.file?._id;

//   console.log("FINAL FILE ID:", fileId);

//   if (!fileId) {
//     alert("File ID missing ❌");
//     return;
//   }

//   const token = localStorage.getItem("token");

//   try {
//     const res = await fetch(
//       `http://localhost:5000/api/share/${fileId}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           expiryDays
//         })
//       }
//     );

//     const data = await res.json();

//     console.log("RESPONSE:", data);

//     if (res.ok) {
//       const shareURL = `http://localhost:3000/share/${data.token}`;

//       setShareData({
//         url: shareURL,
//         expiresAt: data.expiresAt
//       });

//     } else {
//       alert(data.message || "Failed to generate link");
//     }

//   } catch (err) {
//     console.error(err);
//     alert("Error generating link");
//   }
// };



//   // ================= CHART =================

//   const chartData = {
//     labels: ["Used", "Free"],
//     datasets: [
//       {
//         data: [
//           analytics.totalStorage,
//           100 * 1024 * 1024 - analytics.totalStorage
//         ],
//         backgroundColor: ["#3b82f6", "#e5e7eb"]
//       }
//     ]
//   };
//   const readFileContent = (file) => {
//   return new Promise((resolve) => {

//     const reader = new FileReader();

//     reader.onload = () => {
//       resolve(reader.result);
//     };

//     reader.readAsText(file);

//   });
// };

// const generateSummary = (text) => {

//   if (!text) return "No content available.";

//   const sentences = text.split(/[.!?]/).filter(s => s.trim().length > 20);

//   if (sentences.length === 0) {
//     return "Short file with limited content.";
//   }

//   // pick first 2 meaningful sentences
//   const summary = sentences.slice(0, 2).join(". ");

//   return summary + ".";
// };

// const handleSendMessage = async () => {

//   if (!chatInput.trim()) return;

//   const password = prompt("Enter file password");
//   if (!password) return;

//   const token = localStorage.getItem("token");

//   try {
//     setChatLoading(true);

//     // ✅ STEP 1: FETCH ENCRYPTED FILE FROM BACKEND
//     const res = await fetch(
//       `http://localhost:5000/api/files/${chatFile._id}/download`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     const fileData = await res.json();

//     console.log("CHAT FILE DATA:", fileData);

//     // ✅ STEP 2: DECRYPT
//     const decrypted = decryptData(
//       fileData.encryptedData,
//       password,
//       fileData.salt,
//       fileData.iv
//     );

//     if (!decrypted) {
//       alert("Wrong password ❌");
//       return;
//     }

//     // ✅ STEP 3: ADD USER MESSAGE
//     setChatMessages(prev => [
//       ...prev,
//       { role: "user", content: chatInput }
//     ]);

//     // ✅ STEP 4: SEND TO AI
//     const aiRes = await fetch("http://localhost:5000/api/ai/chat", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         content: decrypted,
//         question: chatInput
//       })
//     });

//     const aiData = await aiRes.json();

//     // ✅ STEP 5: ADD AI RESPONSE
//     setChatMessages(prev => [
//       ...prev,
//       { role: "assistant", content: aiData.answer }
//     ]);

//     setChatInput("");

//   } catch (err) {
//     console.error(err);
//     alert("AI failed");
//   } finally {
//     setChatLoading(false);
//   }
// };

//   // ================= UI =================

//   return (
//     <div className="flex h-screen bg-[#f6f8fc]">

//       {/* SIDEBAR */}
//       <Sidebar />

//       {/* MAIN */}
//       <div className="flex-1 flex flex-col">

//         {/* TOPBAR */}
//         <div className="h-16 bg-white border-b px-6 flex items-center justify-between">

//   <div>
//     <h1 className="text-lg font-semibold">Dashboard</h1>
//     <p className="text-sm text-gray-500">
//       Manage your secure files
//     </p>
//   </div>

//   <div className="flex items-center gap-4">
    
//     <input
//       type="text"
//       placeholder="Search files..."
//       value={searchTerm}
//       onChange={(e)=>setSearchTerm(e.target.value)}
//       className="px-4 py-2 border rounded-full w-64 focus:ring-2 focus:ring-blue-500 outline-none"
//     />

//     <div className="w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center font-medium">
//       {userName[0].toUpperCase()}
//     </div>

//   </div>

// </div>

//         {/* CONTENT */}
//         <div className="p-6 space-y-6 overflow-y-auto">

//           {/* ANALYTICS */}
//           <div className="grid grid-cols-3 gap-6">

//   <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
//     <p className="text-gray-500 text-sm">Total Files</p>
//     <h2 className="text-2xl font-semibold mt-1">{analytics.totalFiles}</h2>
//   </div>

//   <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
//     <p className="text-gray-500 text-sm">Storage Used</p>
//     <h2 className="text-2xl font-semibold mt-1">
//       {(analytics.totalStorage / 1024 / 1024).toFixed(2)} MB
//     </h2>
//   </div>

//   <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-center">
//     <div className="w-36 h-36">
//       <Pie data={chartData} />
//     </div>
//   </div>

// </div>

//           {/* UPLOAD */}
//           <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">

//             <h2 className="font-semibold text-lg">Upload File</h2>

//             <input type="file" onChange={(e)=>setSelectedFile(e.target.files[0])} />

//             <input
//               type="password"
//               placeholder="Encryption password"
//               value={password}
//               onChange={(e)=>setPassword(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg"
//             />

//             <button
//               onClick={handleUpload}
//               className="bg-blue-500 text-white px-5 py-2 rounded-lg"
//             >
//               Upload
//             </button>

//           </div>

//           {/* FILE TABLE */}

// <div className="bg-white rounded-xl shadow-sm overflow-hidden">

//   <div className="bg-white rounded-xl shadow-sm overflow-hidden">

//     {loading ? (
//       <Loader text="Loading your secure vault..." />
//     ) : (
//       <table className="w-full text-sm">

//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left">Name</th>
//             <th className="px-6 py-3 text-left">Size</th>
//             <th className="px-6 py-3 text-left">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {files.map(file => (
//             <tr key={file._id} className="border-t hover:bg-gray-50">

//               <td className="px-6 py-4">{file.fileName}</td>

//               <td className="px-6 py-4">
//                 {(file.fileSize / 1024).toFixed(1)} KB
//               </td>

//               <td className="px-6 py-4 flex gap-3">

//                 <button onClick={()=>handleDownload(file)}>⬇️</button>

//                 <button onClick={()=>handleGenerateLink(file)}>🔗</button>

//                 <button onClick={()=>handleDelete(file._id)}>🗑</button>
//               </td>

//             </tr>
//           ))}
//         </tbody>

//       </table>
//     )}

//   </div>
// </div>


// {chatFile && (
//   <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

//     <div className="bg-white w-full max-w-2xl h-[80vh] rounded-2xl shadow-xl flex flex-col">

//       <div className="p-4 border-b font-semibold flex justify-between">
//         <span>Chat with {chatFile.fileName}</span>
//         <button onClick={() => setChatFile(null)}>✖</button>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4 space-y-3">

//         {chatMessages.length === 0 && (
//           <p className="text-gray-400 text-center mt-10">
//             Ask anything about this file...
//           </p>
//         )}

//         {chatMessages.map((msg, i) => (
//           <div
//             key={i}
//             className={`max-w-[70%] px-4 py-2 rounded-lg text-sm ${
//               msg.role === "user"
//                 ? "bg-blue-500 text-white ml-auto"
//                 : "bg-gray-100 text-gray-700"
//             }`}
//           >
//             {msg.content}
//           </div>
//         ))}

//         {chatLoading && (
//           <p className="text-gray-400 text-sm">AI is thinking...</p>
//         )}

//       </div>

//       <div className="p-4 border-t flex gap-2">

//         <input
//           type="text"
//           placeholder="Type your question..."
//           value={chatInput}
//           onChange={(e) => setChatInput(e.target.value)}
//           className="flex-1 px-4 py-2 border rounded-lg"
//         />

//         <button
//           onClick={handleSendMessage}
//           className="bg-purple-500 text-white px-4 py-2 rounded-lg"
//         >
//           Send
//         </button>

//       </div>

//     </div>

//   </div>
// )}


// {/* // ================= ✅ SHARE MODAL (NEW) ================= */}

// {shareData && (
//   <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">

//     <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">

//       <h3 className="text-lg font-semibold mb-4">
//         Share File
//       </h3>

//       <p className="text-sm text-gray-500 mb-3">
//         Anyone with this link can access the file
//       </p>

//       <input
//         type="text"
//         value={shareData.url}
//         readOnly
//         className="w-full px-4 py-2 border rounded-lg mb-3"
//       />

//       <button
//         onClick={() => {
//           navigator.clipboard.writeText(shareData.url);
//           setShowToast(true);
//           setTimeout(() => setShowToast(false), 2000);
//         }}
//         className="w-full bg-blue-500 text-white py-2 rounded-lg mb-3"
//       >
//         Copy Link
//       </button>

//       <p className="text-xs text-gray-400 mb-4">
//         Expires: {new Date(shareData.expiresAt).toLocaleString()}
//       </p>

//       <button
//         onClick={() => setShareData(null)}
//         className="w-full border py-2 rounded-lg"
//       >
//         Close
//       </button>

//     </div>

//   </div>
// )}

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Dashboard;

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { decryptData, encryptData } from "../utils/encryption";
import { Pie } from "react-chartjs-2";
import axios from "axios";
import Loader from "../components/Loader";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { extractTextFromFile } from "../utils/extractText";
import AIInsights from "../components/AIInsights";

ChartJS.register(ArcElement, Tooltip, Legend);

// ── Security badge colors ──
const securityColors = {
  High:   { bg: "#ffe5e5", color: "#cc0000" },
  Medium: { bg: "#fff3cd", color: "#856404" },
  Safe:   { bg: "#e6f4ea", color: "#2d6a4f" },
};

function Dashboard() {
  const navigate      = useNavigate();
  const [files, setFiles]               = useState([]);
  const [allFiles, setAllFiles]         = useState([]); // keep original for search reset
  const [searchTerm, setSearchTerm]     = useState("");
  const [selectedFile, setSelectedFile] = useState(null); // file clicked for AI panel
  const [password, setPassword]         = useState("");
  const [uploadFile, setUploadFile]     = useState(null);
  const [shareData, setShareData]       = useState(null);
  const [showToast, setShowToast]       = useState(false);
  const [expiryDays] = useState(1);
  const [loading, setLoading]           = useState(true);
  const [dupWarning, setDupWarning]     = useState("");

  // Chat states
  const [chatFile, setChatFile]         = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput]       = useState("");
  const [chatLoading, setChatLoading]   = useState(false);

  const [analytics, setAnalytics]       = useState({ totalFiles: 0, totalStorage: 0 });

  const userEmail = localStorage.getItem("userEmail") || "User";
  const userName  = userEmail.split("@")[0];
  const token     = localStorage.getItem("token");

  useEffect(() => {
    if (!token) { navigate("/"); return; }
    fetchFiles();
    fetchAnalytics();
  }, [navigate]);

  // ─── FETCH ───────────────────────────────
  const fetchFiles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/files", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFiles(res.data);
      setAllFiles(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Fetch error:", err.message);
    }
  };

  const fetchAnalytics = async () => {
    const res = await axios.get("http://localhost:5000/api/files/analytics/summary", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAnalytics(res.data);
  };

  // ─── SEARCH ──────────────────────────────
  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setFiles(allFiles); // reset
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/files/search?q=${encodeURIComponent(value)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      setFiles(data);
    } catch (err) {
      console.error("Search error:", err.message);
    }
  };

  // ─── UPLOAD ──────────────────────────────
  // ─────────────────────────────────────────
// Replace ONLY the handleUpload function
// in your Dashboard.js
// ─────────────────────────────────────────

const handleUpload = async () => {
  if (!uploadFile || !password) {
    alert("Select file + enter password");
    return;
  }

  setDupWarning("");

  try {
    // ── STEP 1: EXTRACT TEXT FROM FILE ──
    console.log("📄 Extracting text from:", uploadFile.name);
    const textContent = await extractTextFromFile(uploadFile);
    console.log("✅ Extracted text (first 300 chars):", textContent.slice(0, 300));

    // ── STEP 2: ENCRYPT FILE ──
    const reader = new FileReader();

    reader.onload = async () => {
      const encrypted = encryptData(reader.result, password);

      // ── STEP 3: SEND TO BACKEND WITH TEXT ──
      const res = await fetch("http://localhost:5000/api/files/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fileName:      uploadFile.name,
          fileSize:      uploadFile.size,
          encryptedData: encrypted.encryptedData,
          salt:          encrypted.salt,
          iv:            encrypted.iv,
          textContent,   // ✅ actual file text — AI reads this
        }),
      });

      const data = await res.json();

      // ── DUPLICATE WARNING ──
      if (res.status === 409 && data.isDuplicate) {
        setDupWarning(data.message);
        return;
      }

      // ── SUGGESTED NAME ──
      if (data.suggestedName && data.suggestedName !== uploadFile.name) {
        alert(`📝 AI suggests renaming to: "${data.suggestedName}"`);
      }

      fetchFiles();
      fetchAnalytics();
      setUploadFile(null);
      setPassword("");
      alert("Uploaded ✅ AI analysis complete!");
    };

    reader.readAsDataURL(uploadFile);

  } catch (err) {
    console.error("Upload error:", err.message);
    alert("Upload failed: " + err.message);
  }
};

  // ─── DELETE ──────────────────────────────
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/files/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchFiles();
    fetchAnalytics();
  };

  // ─── DOWNLOAD ────────────────────────────
  const handleDownload = async (file) => {
    const pwd = prompt("Enter password");
    if (!pwd) return;

    const res  = await fetch(`http://localhost:5000/api/files/${file._id}/download`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    const decrypted = decryptData(data.encryptedData, pwd, data.salt, data.iv);
    if (!decrypted) { alert("Wrong password ❌"); return; }

    const a    = document.createElement("a");
    a.href     = decrypted;
    a.download = data.fileName;
    a.click();
  };

  // ─── SHARE LINK ──────────────────────────
  const handleGenerateLink = async (file) => {
    const fileId = file?._id;
    if (!fileId) { alert("File ID missing ❌"); return; }

    const res  = await fetch(`http://localhost:5000/api/share/${fileId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ expiryDays }),
    });
    const data = await res.json();

    if (res.ok) {
      setShareData({ url: `http://localhost:3000/share/${data.token}`, expiresAt: data.expiresAt });
    } else {
      alert(data.message || "Failed to generate link");
    }
  };

  // ─── CHAT ────────────────────────────────
  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const pwd = prompt("Enter file password");
    if (!pwd) return;

    try {
      setChatLoading(true);

      const res      = await fetch(`http://localhost:5000/api/files/${chatFile._id}/download`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const fileData = await res.json();

      const decrypted = decryptData(fileData.encryptedData, pwd, fileData.salt, fileData.iv);
      if (!decrypted) { alert("Wrong password ❌"); return; }

      setChatMessages((prev) => [...prev, { role: "user", content: chatInput }]);

      const aiRes  = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: decrypted, question: chatInput }),
      });
      const aiData = await aiRes.json();

      setChatMessages((prev) => [...prev, { role: "assistant", content: aiData.answer }]);
      setChatInput("");
    } catch (err) {
      console.error(err);
      alert("AI failed");
    } finally {
      setChatLoading(false);
    }
  };

  // ─── CHART ───────────────────────────────
  const chartData = {
    labels: ["Used", "Free"],
    datasets: [{
      data: [analytics.totalStorage, 100 * 1024 * 1024 - analytics.totalStorage],
      backgroundColor: ["#3b82f6", "#e5e7eb"],
    }],
  };

  // ─── UI ──────────────────────────────────
  return (
    <div className="flex h-screen bg-[#f6f8fc]">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOPBAR */}
        <div className="h-16 bg-white border-b px-6 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <p className="text-sm text-gray-500">Manage your secure files</p>
          </div>
          <div className="flex items-center gap-4">
            {/* ── SMART SEARCH ── */}
            <input
              type="text"
              placeholder="Search by name, tag, summary..."
              value={searchTerm}
              onChange={handleSearch}
              className="px-4 py-2 border rounded-full w-72 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center font-medium">
              {userName[0].toUpperCase()}
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6 overflow-y-auto flex gap-6">

          <div className="flex-1 space-y-6">

            {/* ANALYTICS */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <p className="text-gray-500 text-sm">Total Files</p>
                <h2 className="text-2xl font-semibold mt-1">{analytics.totalFiles}</h2>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <p className="text-gray-500 text-sm">Storage Used</p>
                <h2 className="text-2xl font-semibold mt-1">
                  {(analytics.totalStorage / 1024 / 1024).toFixed(2)} MB
                </h2>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-center">
                <div className="w-36 h-36"><Pie data={chartData} /></div>
              </div>
            </div>

            {/* UPLOAD */}
            <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
              <h2 className="font-semibold text-lg">Upload File</h2>
              <input type="file" onChange={(e) => setUploadFile(e.target.files[0])} />
              <input
                type="password"
                placeholder="Encryption password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
              {/* ── DUPLICATE WARNING ── */}
              {dupWarning && (
                <p className="text-red-500 text-sm font-medium">⚠️ {dupWarning}</p>
              )}
              <button onClick={handleUpload} className="bg-blue-500 text-white px-5 py-2 rounded-lg">
                Upload
              </button>
            </div>

            {/* FILE TABLE */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {loading ? (
                <Loader text="Loading your secure vault..." />
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left">Name</th>
                      <th className="px-6 py-3 text-left">Size</th>
                      <th className="px-6 py-3 text-left">Security</th>
                      <th className="px-6 py-3 text-left">Tags</th>
                      <th className="px-6 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file) => {
                      const sc = securityColors[file.securityLevel] || securityColors["Safe"];
                      return (
                        <tr
                          key={file._id}
                          className={`border-t hover:bg-gray-50 cursor-pointer ${
                            selectedFile?._id === file._id ? "bg-blue-50" : ""
                          }`}
                          onClick={() => setSelectedFile(file)}
                        >
                          <td className="px-6 py-4">{file.fileName}</td>
                          <td className="px-6 py-4">{(file.fileSize / 1024).toFixed(1)} KB</td>
                          <td className="px-6 py-4">
                            <span style={{ background: sc.bg, color: sc.color, padding: "3px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 }}>
                              {file.securityLevel || "Safe"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs text-gray-500">
                            {file.tags?.join(", ") || "—"}
                          </td>
                          <td className="px-6 py-4 flex gap-3">
                            <button onClick={(e) => { e.stopPropagation(); handleDownload(file); }}>⬇️</button>
                            <button onClick={(e) => { e.stopPropagation(); handleGenerateLink(file); }}>🔗</button>
                            <button onClick={(e) => { e.stopPropagation(); setChatFile(file); setChatMessages([]); }}>💬</button>
                            <button onClick={(e) => { e.stopPropagation(); handleDelete(file._id); }}>🗑</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

          </div>

          {/* ── AI PANEL (right side, shows when file is clicked) ── */}
          {selectedFile && (
            <div className="w-80 bg-white rounded-xl shadow-sm p-5 h-fit sticky top-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-base">🤖 AI Analysis</h3>
                <button onClick={() => setSelectedFile(null)} className="text-gray-400 text-sm">✖</button>
              </div>

              <p className="text-xs text-gray-500 mb-4 truncate">{selectedFile.fileName}</p>
                
              {/* Summary */}
              <div className="mb-4">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">📄 Summary</p>
                <p className="text-sm text-gray-700">{selectedFile.summary || "No summary available."}</p>
              </div>

              {/* Security */}
              <div className="mb-4">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">🔐 Security</p>
                {(() => {
                  const sc = securityColors[selectedFile.securityLevel] || securityColors["Safe"];
                  return (
                    <>
                      <span style={{ background: sc.bg, color: sc.color, padding: "3px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>
                        {selectedFile.securityLevel || "Safe"}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">{selectedFile.securityReason}</p>
                    </>
                  );
                })()}
              </div>

              {/* Tags */}
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">🏷️ Tags</p>
                <div className="flex flex-wrap gap-2">
                  {selectedFile.tags?.length > 0
                    ? selectedFile.tags.map((tag) => (
                        <span key={tag} className="bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))
                    : <span className="text-xs text-gray-400">No tags</span>
                  }
                </div>
              </div>
            </div>
          )}
           <AIInsights token={token} selectedFile={selectedFile} />

        </div>
      </div>

      {/* ── CHAT MODAL ── */}
      {chatFile && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl h-[80vh] rounded-2xl shadow-xl flex flex-col">
            <div className="p-4 border-b font-semibold flex justify-between">
              <span>Chat with {chatFile.fileName}</span>
              <button onClick={() => setChatFile(null)}>✖</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.length === 0 && (
                <p className="text-gray-400 text-center mt-10">Ask anything about this file...</p>
              )}
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[70%] px-4 py-2 rounded-lg text-sm ${
                    msg.role === "user" ? "bg-blue-500 text-white ml-auto" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              {chatLoading && <p className="text-gray-400 text-sm">AI is thinking...</p>}
            </div>
            <div className="p-4 border-t flex gap-2">
              <input
                type="text"
                placeholder="Type your question..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-4 py-2 border rounded-lg"
              />
              <button onClick={handleSendMessage} className="bg-purple-500 text-white px-4 py-2 rounded-lg">
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── SHARE MODAL ── */}
      {shareData && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Share File</h3>
            <p className="text-sm text-gray-500 mb-3">Anyone with this link can access the file</p>
            <input type="text" value={shareData.url} readOnly className="w-full px-4 py-2 border rounded-lg mb-3" />
            <button
              onClick={() => { navigator.clipboard.writeText(shareData.url); setShowToast(true); setTimeout(() => setShowToast(false), 2000); }}
              className="w-full bg-blue-500 text-white py-2 rounded-lg mb-3"
            >
              Copy Link
            </button>
            <p className="text-xs text-gray-400 mb-4">Expires: {new Date(shareData.expiresAt).toLocaleString()}</p>
            <button onClick={() => setShareData(null)} className="w-full border py-2 rounded-lg">Close</button>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
          ✅ Link copied!
        </div>
      )}

    </div>
  );
}

export default Dashboard;