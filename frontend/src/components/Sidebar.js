// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { logoutUser } from "../utils/auth";

// function Sidebar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleLogout = () => {
//     logoutUser();
//     navigate("/");
//   };

//   const activeStyle = (path) => ({
//     display: "block",
//     padding: "10px",
//     borderRadius: "6px",
//     textDecoration: "none",
//     marginBottom: "8px",
//     background: location.pathname === path ? "#2d3748" : "transparent",
//     color: "white",
//   });

//   return (
//     <div className="sidebar">
//       <h2>🔐 SecureVault</h2>

//       <Link to="/dashboard" style={activeStyle("/dashboard")}>
//         📊 Dashboard
//       </Link>

//       <Link to="/my-files" style={activeStyle("/my-files")}>
//         📂 My Files
//       </Link>

//       <Link to="/shared" style={activeStyle("/shared")}>
//         🔗 Shared Files
//       </Link>

//       <Link to="/settings" style={activeStyle("/settings")}>
//         ⚙ Settings
//       </Link>

//       <button
//         onClick={handleLogout}
//         style={{
//           marginTop: "20px",
//           background: "#e53e3e",
//           border: "none",
//           padding: "8px",
//           borderRadius: "6px",
//           color: "white",
//           cursor: "pointer",
//           width: "100%",
//         }}
//       >
//         🚪 Logout
//       </button>
//     </div>
//   );
// }

// export default Sidebar;

// import { useNavigate } from "react-router-dom";

// export default function Sidebar(){

// const navigate = useNavigate();

// return(

// <div className="sidebar">

// <h2 className="logo">🔐 SecureVault</h2>

// <button className="active" onClick={()=>navigate("/dashboard")}>
// 📊 Dashboard
// </button>

// <button onClick={()=>navigate("/files")}>
// 📁 My Files
// </button>

// <button onClick={()=>navigate("/sharing")}>
// 🔗 Shared
// </button>

// <button onClick={()=>navigate("/settings")}>
// ⚙️ Settings
// </button>

// <div style={{marginTop:"auto"}}>
// <button className="logout-btn">
// 🚪 Logout
// </button>
// </div>

// </div>

// )
// }

import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Folder, Share2, Settings } from "lucide-react";


export default function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  // const menu = [
  //   { name: "Dashboard", path: "/dashboard", icon: "📊" },
  //   { name: "My Files", path: "/my-files", icon: "📁" },
  //   { name: "Shared", path: "/shared", icon: "🔗" },
  //   { name: "Settings", path: "/settings", icon: "⚙️" }
  // ];
  const menu = [
  { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18}/> },
  { name: "My Files", path: "/my-files", icon: <Folder size={18}/> },
  { name: "Shared", path: "/shared", icon: <Share2 size={18}/> },
  { name: "Settings", path: "/settings", icon: <Settings size={18}/> }
];

  return (
  
    <div className="w-60 bg-white border-r border-gray-200 p-5 flex flex-col">

      {/* LOGO */}
      <h1 className="text-xl font-semibold mb-8">
        🔐 SecureVault
      </h1>

      {/* MENU */}
      <div className="space-y-2">

        {menu.map((item) => {

          const isActive = location.pathname === item.path;

          return (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm font-medium transition-all duration-200

${isActive
  ? "bg-blue-50 text-blue-600"
  : "text-gray-600 hover:bg-gray-100 hover:translate-x-1"
}`}
            >
              <span>{item.icon}</span>
              {item.name}
            </div>
          );
        })}

      </div>

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="mt-auto bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>

    </div>
  );
}

