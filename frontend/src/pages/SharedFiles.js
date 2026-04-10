
// import { useEffect, useState } from "react";
// import Sidebar from "../components/Sidebar";

// function SharedFiles() {

//   const [sharedFiles, setSharedFiles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchSharedFiles = async () => {

//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch(
//           "http://localhost:5000/api/share/my-shares",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`
//             }
//           }
//         );

//         const data = await res.json();

//         console.log("SHARED FILES:", data);

//         setSharedFiles(data);

//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }

//     };

//     fetchSharedFiles();
//   }, []);

//   return (
//     <div className="flex h-screen bg-[#f6f8fc]">

//       <Sidebar />

//       <div className="flex-1 p-6">

//         <h1 className="text-xl font-semibold mb-6">
//           Shared Files
//         </h1>

//         <div className="bg-white rounded-xl shadow-sm overflow-hidden">

//           {loading ? (
//             <p className="p-6 text-gray-400 text-center">
//               Loading shared files...
//             </p>
//           ) : (
//             <table className="w-full text-sm">

//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left">Name</th>
//                   <th className="px-6 py-3 text-left">Size</th>
//                   <th className="px-6 py-3 text-left">Expiry</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {sharedFiles.length === 0 ? (
//                   <tr>
//                     <td colSpan="3" className="text-center py-6 text-gray-400">
//                       No shared files yet
//                     </td>
//                   </tr>
//                 ) : (
//                   sharedFiles.map((share) => (
//                     <tr key={share._id} className="border-t hover:bg-gray-50">

//                       <td className="px-6 py-4">
//                         {share.file?.fileName}
//                       </td>

//                       <td className="px-6 py-4">
//                         {(share.file?.fileSize / 1024).toFixed(1)} KB
//                       </td>

//                       <td className="px-6 py-4">
//                         {new Date(share.expiresAt).toLocaleString()}
//                       </td>

//                     </tr>
//                   ))
//                 )}
//               </tbody>

//             </table>
//           )}

//         </div>

//       </div>

//     </div>
//   );
// }

// export default SharedFiles;
// import { useEffect, useState } from "react";

// function SharedFiles() {
//   const [sharedFiles, setSharedFiles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchSharedFiles = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch(
//           "http://localhost:5000/api/share/my-shares",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await res.json();

//         console.log("SHARED RESPONSE:", data);

//         // ✅ FIX
//         setSharedFiles(Array.isArray(data) ? data : []);

//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSharedFiles();
//   }, []);

//   if (loading) {
//     return <p>Loading shared files...</p>;
//   }

//   return (
//     <div className="p-6">

//       <h2 className="text-xl font-semibold mb-4">
//         Shared Files
//       </h2>

//       <div className="bg-white rounded-xl shadow-sm overflow-hidden">

//         <table className="w-full text-sm">

//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left">Name</th>
//               <th className="px-6 py-3 text-left">Size</th>
//               <th className="px-6 py-3 text-left">Expiry</th>
//               <th className="px-6 py-3 text-left">Link</th>
//             </tr>
//           </thead>

//           <tbody>
//             {sharedFiles.map((share) => (
//               <tr key={share._id} className="border-t">

//                 <td className="px-6 py-4">
//                   {share.file?.fileName}
//                 </td>

//                 <td className="px-6 py-4">
//                   {(share.file?.fileSize / 1024).toFixed(1)} KB
//                 </td>

//                 <td className="px-6 py-4">
//                   {new Date(share.expiresAt).toLocaleString()}
//                 </td>

//                 <td className="px-6 py-4">
//                   <a
//                     href={`http://localhost:3000/share/${share.token}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="text-blue-500 underline"
//                   >
//                     Open
//                   </a>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

// export default SharedFiles;
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function SharedFiles() {
  const [sharedFiles, setSharedFiles] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [copied, setCopied]           = useState("");

  useEffect(() => {
    fetchSharedFiles();
  }, []);

  const fetchSharedFiles = async () => {
    try {
      const token = localStorage.getItem("token");
      const res   = await fetch("http://localhost:5000/api/share/my-shares", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data  = await res.json();
      setSharedFiles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch shared files error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (token) => {
    navigator.clipboard.writeText(`http://localhost:3000/share/${token}`);
    setCopied(token);
    setTimeout(() => setCopied(""), 2000);
  };

  const isExpired = (expiresAt) => new Date(expiresAt) < new Date();

  const getFileIcon = (fileName) => {
    if (!fileName) return "📄";
    const ext = fileName.split(".").pop().toLowerCase();
    if (ext === "pdf")  return "📕";
    if (ext === "docx" || ext === "doc") return "📘";
    if (ext === "txt")  return "📄";
    if (ext === "xlsx" || ext === "csv") return "📗";
    if (["png","jpg","jpeg","gif"].includes(ext)) return "🖼️";
    return "📦";
  };

  const getTimeLeft = (expiresAt) => {
    const diff  = new Date(expiresAt) - new Date();
    if (diff <= 0) return "Expired";
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days  = Math.floor(hours / 24);
    if (days > 0)  return `${days} day${days > 1 ? "s" : ""} left`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} left`;
    return "< 1 hour left";
  };

  return (
    <div className="flex h-screen bg-[#f6f8fc]">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOPBAR */}
        <div className="h-16 bg-white border-b px-6 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Shared Files</h1>
            <p className="text-sm text-gray-500">
              {sharedFiles.length} file{sharedFiles.length !== 1 ? "s" : ""} shared
            </p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 overflow-y-auto">

          {loading ? (
            <p className="text-gray-400 text-sm">Loading...</p>

          ) : sharedFiles.length === 0 ? (

            <div className="flex flex-col items-center justify-center mt-24 text-center">
              <div className="text-6xl mb-4">🔗</div>
              <h3 className="text-lg font-semibold text-gray-700">No shared files yet</h3>
              <p className="text-gray-400 text-sm mt-2">
                Go to Dashboard → click 🔗 on any file to share it
              </p>
            </div>

          ) : (

            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
              {sharedFiles.map((share) => {
                const expired  = isExpired(share.expiresAt);
                const timeLeft = getTimeLeft(share.expiresAt);
                const icon     = getFileIcon(share.file?.fileName);

                return (
                  <div
                    key={share._id}
                    style={{
                      background:   "#ffffff",
                      borderRadius: "14px",
                      padding:      "18px 20px",
                      boxShadow:    "0 1px 6px rgba(0,0,0,0.07)",
                      borderLeft:   `4px solid ${expired ? "#f87171" : "#4f46e5"}`,
                      display:      "flex",
                      alignItems:   "center",
                      gap:          "16px",
                    }}
                  >
                    {/* FILE ICON */}
                    <div style={{
                      fontSize:       "26px",
                      width:          "50px",
                      height:         "50px",
                      background:     expired ? "#fef2f2" : "#eef2ff",
                      borderRadius:   "12px",
                      display:        "flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      flexShrink:     0,
                    }}>
                      {icon}
                    </div>

                    {/* FILE INFO */}
                    <div style={{ flex: 1, minWidth: 0 }}>

                      <p style={{
                        fontWeight:   "600",
                        fontSize:     "15px",
                        color:        "#1a1a2e",
                        marginBottom: "5px",
                        overflow:     "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace:   "nowrap",
                      }}>
                        {share.file?.fileName || "Unknown file"}
                      </p>

                      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>

                        <span style={{ fontSize: "12px", color: "#888" }}>
                          📦 {share.file?.fileSize
                            ? `${(share.file.fileSize / 1024).toFixed(1)} KB`
                            : "—"}
                        </span>

                        <span style={{ fontSize: "12px", color: "#888" }}>
                          📅 {new Date(share.createdAt).toLocaleDateString()}
                        </span>

                        <span style={{
                          fontSize:   "12px",
                          color:      expired ? "#cc0000" : "#2d6a4f",
                          fontWeight: "600",
                        }}>
                          ⏱ {timeLeft}
                        </span>

                      </div>

                      <p style={{ fontSize: "11px", color: "#bbb", marginTop: "4px" }}>
                        Expires: {new Date(share.expiresAt).toLocaleString()}
                      </p>

                    </div>

                    {/* ACTIONS */}
                    <div style={{
                      display:       "flex",
                      flexDirection: "column",
                      alignItems:    "flex-end",
                      gap:           "8px",
                      flexShrink:    0,
                    }}>

                      {/* Status */}
                      <span style={{
                        background:   expired ? "#ffe5e5" : "#e6f4ea",
                        color:        expired ? "#cc0000" : "#2d6a4f",
                        padding:      "3px 12px",
                        borderRadius: "20px",
                        fontSize:     "12px",
                        fontWeight:   "600",
                      }}>
                        {expired ? "Expired" : "Active"}
                      </span>

                      <div style={{ display: "flex", gap: "8px" }}>

                        <button
                          onClick={() => handleCopy(share.token)}
                          style={{
                            background:   copied === share.token ? "#e6f4ea" : "#f0f0ff",
                            color:        copied === share.token ? "#2d6a4f" : "#4f46e5",
                            border:       "none",
                            padding:      "6px 12px",
                            borderRadius: "8px",
                            fontSize:     "12px",
                            fontWeight:   "600",
                            cursor:       "pointer",
                          }}
                        >
                          {copied === share.token ? "✅ Copied" : "📋 Copy"}
                        </button>

                        {!expired && (
                          <a
                            href={`http://localhost:3000/share/${share.token}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              background:     "#4f46e5",
                              color:          "#fff",
                              padding:        "6px 12px",
                              borderRadius:   "8px",
                              fontSize:       "12px",
                              fontWeight:     "600",
                              textDecoration: "none",
                            }}
                          >
                            🔗 Open
                          </a>
                        )}

                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default SharedFiles;
