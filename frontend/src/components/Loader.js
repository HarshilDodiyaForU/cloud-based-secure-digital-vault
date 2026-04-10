function Loader({ text = "Loading SecureVault..." }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#f6f8fc]/80 backdrop-blur-sm z-50">

      <div className="bg-white/70 backdrop-blur-xl border border-white/40 px-10 py-8 rounded-2xl shadow-2xl flex flex-col items-center gap-5 animate-fadeIn">

        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
            S
          </div>
          <h2 className="font-semibold text-gray-700">
            SecureVault
          </h2>
        </div>

        {/* Spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        {/* Text */}
        <p className="text-gray-500 text-sm tracking-wide">
          {text}
        </p>

      </div>

    </div>
  );
}

export default Loader;