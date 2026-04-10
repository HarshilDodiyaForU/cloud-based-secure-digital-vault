import { useNavigate } from "react-router-dom";

function Landing() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-[#f6f8fc] flex flex-col">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 bg-white border-b">

        <h1 className="text-lg font-semibold">
          SecureVault
        </h1>

        <div className="flex gap-4">
          <button
            onClick={()=>navigate("/login")}
            className="text-gray-600 hover:text-black"
          >
            Login
          </button>

          <button
            onClick={()=>navigate("/signup")}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Create Account
          </button>
        </div>

      </div>

      {/* HERO */}
      <div className="flex flex-1 items-center justify-center text-center px-6">

        <div className="max-w-xl">

          <h1 className="text-4xl font-semibold mb-4">
            SecureVault
          </h1>

          <p className="text-gray-500 mb-6">
            Secure, encrypted cloud storage with complete privacy
          </p>

          <div className="flex justify-center gap-4">

            <button
              onClick={()=>navigate("/signup")}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Create Account
            </button>

            <button
              onClick={()=>navigate("/login")}
              className="border px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Login
            </button>

          </div>

        </div>

      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-3 gap-6 px-20 pb-16">

        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <h3 className="font-medium mb-2">End-to-End Encryption</h3>
          <p className="text-gray-500 text-sm">
            Your data stays private and secure
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <h3 className="font-medium mb-2">Cloud Storage</h3>
          <p className="text-gray-500 text-sm">
            Access files anytime, anywhere
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <h3 className="font-medium mb-2">Secure Sharing</h3>
          <p className="text-gray-500 text-sm">
            Share files with protected links
          </p>
        </div>

      </div>

    </div>
  );
}

export default Landing;
