import { useState } from "react";
import { useParams } from "react-router-dom";

function ResetPassword() {

  const { token } = useParams();
  const [password, setPassword] = useState("");

  const handleReset = async () => {

    const res = await fetch(
      `http://localhost:5000/api/auth/reset-password/${token}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      }
    );

    if (res.ok) {
      alert("Password reset successful");
    }

  };

  return (

    <div className="h-screen flex items-center justify-center">

      <div className="bg-white p-8 rounded-xl shadow-sm">

        <h2 className="mb-4 font-semibold">
          Set New Password
        </h2>

        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        <button
          onClick={handleReset}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Reset Password
        </button>

      </div>

    </div>

  );

}

export default ResetPassword;