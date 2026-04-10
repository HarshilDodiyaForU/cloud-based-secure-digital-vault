

// import { useState } from "react";

// function Settings() {

//   const userEmail = localStorage.getItem("userEmail") || "";

//   const [password, setPassword] = useState("");
//   const [oldPassword, setOldPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [confirmDelete, setConfirmDelete] = useState(false);
//   const [showToast, setShowToast] = useState(false);

//   // 🔐 UPDATE PASSWORD
//   const handlePasswordUpdate = async () => {

//     if (!oldPassword || !password) {
//       alert("Fill all fields");
//       return;
//     }

//     const token = localStorage.getItem("token");

//     const res = await fetch("http://localhost:5000/api/auth/update-password", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         oldPassword: oldPassword.trim(),
//         newPassword: password.trim()
//       }),
//     });

//     if (res.ok) {
//       setOldPassword("");
//       setPassword("");

//       setShowToast(true);
//       setTimeout(() => setShowToast(false), 2000);

//     } else {
//       alert("Wrong current password");
//     }

//   };

//   // 🗑 DELETE ACCOUNT
//   const handleDeleteAccount = async () => {

//     const token = localStorage.getItem("token");

//     const res = await fetch("http://localhost:5000/api/auth/delete-account", {
//       method: "DELETE",
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (res.ok) {
//       localStorage.clear();
//       window.location.href = "/";
//     } else {
//       alert("Failed to delete account");
//     }

//   };

//   return (

//     <div className="p-6 bg-[#f6f8fc] min-h-screen">

//       <h1 className="text-xl font-semibold mb-6">Settings</h1>

//       <div className="max-w-2xl space-y-6">

//         {/* PROFILE */}
//         <div className="bg-white p-6 rounded-xl shadow-sm">
//           <h2 className="font-semibold mb-4">Profile</h2>

//           <input
//             type="text"
//             value={userEmail}
//             readOnly
//             className="w-full px-4 py-2 border rounded-lg bg-gray-100"
//           />
//         </div>

//         {/* SECURITY */}
//         <div className="bg-white p-6 rounded-xl shadow-sm">

//           <h2 className="font-semibold mb-4">Security</h2>

//           <div className="space-y-3">

//             <input
//               type="password"
//               placeholder="Current password"
//               value={oldPassword}
//               onChange={(e)=>setOldPassword(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg"
//             />

//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="New password"
//               value={password}
//               onChange={(e)=>setPassword(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg"
//             />

//             <button
//               onClick={()=>setShowPassword(!showPassword)}
//               className="text-sm text-gray-500"
//             >
//               {showPassword ? "Hide password" : "Show password"}
//             </button>

//             <button
//               onClick={handlePasswordUpdate}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
//             >
//               Update Password
//             </button>

//           </div>

//         </div>

//         {/* ACCOUNT */}
//         <div className="bg-white p-6 rounded-xl shadow-sm">

//           <h2 className="font-semibold mb-4">Account</h2>

//           <div className="flex gap-4">

//             <button
//               onClick={() => {
//                 localStorage.clear();
//                 window.location.href = "/";
//               }}
//               className="text-gray-600 hover:text-black"
//             >
//               Logout
//             </button>

//             <button
//               onClick={() => setConfirmDelete(true)}
//               className="text-gray-400 hover:text-black"
//             >
//               Delete Account
//             </button>

//           </div>

//         </div>

//       </div>

//       {/* DELETE MODAL */}
//       {confirmDelete && (
//         <div className="fixed inset-0 bg-black/30 flex items-center justify-center">

//           <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">

//             <h3 className="font-semibold mb-2">Delete Account</h3>

//             <p className="text-sm text-gray-500 mb-4">
//               This action cannot be undone.
//             </p>

//             <div className="flex gap-3">

//               <button
//                 onClick={handleDeleteAccount}
//                 className="bg-black text-white px-4 py-2 rounded-lg"
//               >
//                 Delete
//               </button>

//               <button
//                 onClick={() => setConfirmDelete(false)}
//                 className="border px-4 py-2 rounded-lg"
//               >
//                 Cancel
//               </button>

//             </div>

//           </div>

//         </div>
//       )}

//       {/* ✅ TOAST (FIXED POSITION) */}
//       {showToast && (
//         <div className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-lg shadow-md">
//           Password updated successfully
//         </div>
//       )}

//     </div>
//   );
// }

// export default Settings;

import { useState } from "react";

function Settings() {

  const userEmail = localStorage.getItem("userEmail") || "";

  const [password, setPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // 🔐 UPDATE PASSWORD
  const handlePasswordUpdate = async () => {

    if (!oldPassword || !password) {
      alert("Fill all fields");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/auth/update-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        oldPassword: oldPassword.trim(),
        newPassword: password.trim()
      }),
    });

    if (res.ok) {
      setOldPassword("");
      setPassword("");

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);

    } else {
      alert("Wrong current password");
    }

  };

  // 🗑 DELETE ACCOUNT
  const handleDeleteAccount = async () => {

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/auth/delete-account", {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      localStorage.clear();
      window.location.href = "/";
    } else {
      alert("Failed to delete account");
    }

  };

  return (

    <div className="p-6 bg-[#f6f8fc] min-h-screen">

      <h1 className="text-xl font-semibold mb-6">Settings</h1>

      <div className="max-w-2xl space-y-6">

        {/* PROFILE */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Profile</h2>

          <input
            type="text"
            value={userEmail}
            readOnly
            className="w-full px-4 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        {/* SECURITY */}
        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="font-semibold mb-4">Security</h2>

          <div className="space-y-3">

            <input
              type="password"
              placeholder="Current password"
              value={oldPassword}
              onChange={(e)=>setOldPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="New password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />

            {/* ✅ UPDATED SECTION (FIXED SPACING) */}
            <div className="flex items-center justify-between mt-2">

              <button
                onClick={()=>setShowPassword(!showPassword)}
                className="text-sm text-gray-500"
              >
                {showPassword ? "Hide password" : "Show password"}
              </button>

              <button
                onClick={handlePasswordUpdate}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              >
                Update Password
              </button>

            </div>

          </div>

        </div>

        {/* ACCOUNT */}
        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="font-semibold mb-4">Account</h2>

          <div className="flex gap-4">

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/";
              }}
              className="text-gray-600 hover:text-black"
            >
              Logout
            </button>

            <button
              onClick={() => setConfirmDelete(true)}
              className="text-gray-400 hover:text-black"
            >
              Delete Account
            </button>

          </div>

        </div>

      </div>

      {/* DELETE MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">

            <h3 className="font-semibold mb-2">Delete Account</h3>

            <p className="text-sm text-gray-500 mb-4">
              This action cannot be undone.
            </p>

            <div className="flex gap-3">

              <button
                onClick={handleDeleteAccount}
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

              <button
                onClick={() => setConfirmDelete(false)}
                className="border px-4 py-2 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

      {/* TOAST */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-lg shadow-md">
          Password updated successfully
        </div>
      )}

    </div>
  );
}

export default Settings;