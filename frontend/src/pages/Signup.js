// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import API from "../utils/api";

// function Signup() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const navigate = useNavigate();

//   // 🔐 Password validation function
//   const validatePassword = (password) => {

//     const regex =
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

//     return regex.test(password);
//   };

//   const handleSignup = async (e) => {

//     e.preventDefault();

//     // 🚨 Check password strength
//     if (!validatePassword(password)) {
//       alert(
//         "Password must contain:\n\n• Minimum 8 characters\n• One uppercase letter\n• One lowercase letter\n• One number\n• One special character"
//       );
//       return;
//     }

//     try {

//       await API.post("/auth/signup", { email, password });

//       alert("Signup successful!");
//       navigate("/");

//     } catch (err) {

//       alert(err.response?.data?.message || "Error occurred");

//     }

//   };

//   return (

//     <div className="auth-container">

//       <h2>🛡 Create Vault Account</h2>

//       <form onSubmit={handleSignup}>

//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <div style={{ position: "relative" }}>

//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Create Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <span
//             onClick={() => setShowPassword(!showPassword)}
//             style={{
//               position: "absolute",
//               right: "12px",
//               top: "50%",
//               transform: "translateY(-50%)",
//               cursor: "pointer",
//               fontSize: "18px"
//             }}
//           >
//             {showPassword ? "🙈" : "👁️"}
//           </span>

//         </div>

//         {/* Password hint */}
//         <p style={{
//           fontSize: "12px",
//           marginTop: "5px",
//           color: "#777"
//         }}>
//           Password must include uppercase, lowercase, number and special character.
//         </p>

//         <button type="submit" className="signup-button">
//           Signup
//         </button>

//       </form>

//       <p>
//         Already have account? <Link to="/">Login</Link>
//       </p>

//     </div>

//   );

// }

// export default Signup;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [passwordRules, setPasswordRules] = useState({
  length: false,
  upper: false,
  lower: false,
  number: false,
  special: false
});
  const validatePassword = (value) => {

  setPassword(value);

  setPasswordRules({
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /[0-9]/.test(value),
    special: /[^A-Za-z0-9]/.test(value)
  });

};
  const isValid = Object.values(passwordRules).every(Boolean);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async () => {
    try {

      await axios.post(
        "http://localhost:5000/api/auth/signup",
        { email, password }
      );

      alert("Account created");
      navigate("/login");

    } catch {
      alert("Signup failed");
    }
  };

  return (

    <div className="h-screen flex items-center justify-center bg-[#f6f8fc]">

      <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md">

        <h2 className="text-2xl font-semibold text-center mb-2">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Start using SecureVault
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <div className="relative mb-2">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e)=>validatePassword(e.target.value)}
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

  <div className="text-sm mb-4 space-y-1">

  <p className={passwordRules.length ? "text-green-500" : "text-gray-400"}>
    ✔ At least 8 characters
  </p>

  <p className={passwordRules.upper ? "text-green-500" : "text-gray-400"}>
    ✔ One uppercase letter
  </p>

  <p className={passwordRules.lower ? "text-green-500" : "text-gray-400"}>
    ✔ One lowercase letter
  </p>

  <p className={passwordRules.number ? "text-green-500" : "text-gray-400"}>
    ✔ One number
  </p>

  <p className={passwordRules.special ? "text-green-500" : "text-gray-400"}>
    ✔ One special character
  </p>

</div>

        {/* <button
          onClick={handleSignup}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Create Account
        </button> */}
        <button
  onClick={handleSignup}
  disabled={!isValid}
  className={`w-full py-2 rounded-lg text-white transition
    ${isValid ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-300 cursor-not-allowed"}
  `}
>
  Create Account
</button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span
            onClick={()=>navigate("/login")}
            className="text-blue-500 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>

    </div>
  );
}

export default Signup;
