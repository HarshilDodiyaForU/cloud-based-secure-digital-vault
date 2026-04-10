import { useState } from "react";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = async () => {

    await fetch("http://localhost:5000/api/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    alert("If email exists, reset link sent");
  };

  return (

    <div className="h-screen flex items-center justify-center bg-[#f6f8fc]">

      <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md">

        <h2 className="text-xl font-semibold mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 mb-4">
          Enter your email to receive reset link
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          Send Reset Link
        </button>

      </div>

    </div>

  );

}

export default ForgotPassword;