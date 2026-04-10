// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// function Login(){

// const [email,setEmail] = useState("");
// const [password,setPassword] = useState("");

// const navigate = useNavigate();

// const handleLogin = async () => {

// try {

// const res = await axios.post(
// "http://localhost:5000/api/auth/login",
// { email, password }
// );

// localStorage.setItem("token", res.data.token);
// localStorage.setItem("userEmail", email);

// navigate("/dashboard");

// } catch (err) {
// alert("Login failed");
// }

// };

// return(

// <div className="login-page">

// <div className="login-card glass">

// <h2>🔐 Welcome Back</h2>

// <p className="subtitle">
// Sign in to access your secure vault
// </p>

// <div className="input-group">
// <span>📧</span>
// <input
// type="email"
// placeholder="Enter your email"
// value={email}
// onChange={(e)=>setEmail(e.target.value)}
// />
// </div>

// <div className="input-group">
// <span>🔒</span>
// <input
// type="password"
// placeholder="Enter your password"
// value={password}
// onChange={(e)=>setPassword(e.target.value)}
// />
// </div>

// <button onClick={handleLogin} className="primary-btn full">
// Sign In
// </button>

// <p className="switch-text">
// Don't have an account?
// <span onClick={()=>navigate("/signup")}>
// Create Account
// </span>
// </p>

// </div>

// </div>

// );
// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userEmail", email);

      navigate("/dashboard");

    } catch {
      alert("Login failed");
    }
  };

  return (

    <div className="h-screen flex items-center justify-center bg-[#f6f8fc]">

      <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md animate-fadeIn">

        <h2 className="text-2xl font-semibold text-center mb-2">
          Welcome Back
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Sign in to your account
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:scale-[1.01] outline-none"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <div className="relative mb-4">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
    className="w-full px-4 py-2 pr-16 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
  />

  <button
    type="button"
    onClick={()=>setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-black"
  >
    {showPassword ? "Hide" : "Show"}
  </button>

</div>
<p
  onClick={()=>navigate("/forgot-password")}
  className="text-sm text-gray-500 hover:text-black cursor-pointer mb-3"
>
  Forgot password?
</p>
        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 hover:scale-[1.02] active:scale-[0.98] transition"
          
        >
          Sign In
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <span
            onClick={()=>navigate("/signup")}
            className="text-blue-500 cursor-pointer"
          >
            Create one
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;