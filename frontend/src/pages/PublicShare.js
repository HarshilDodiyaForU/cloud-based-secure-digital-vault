import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { decryptData } from "../utils/encryption";
import Loader from "../components/Loader";

function PublicShare() {

  const { token } = useParams();
  console.log("TOKEN FROM URL:", token);

  const [fileData, setFileData] = useState(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchFile = async () => {
  try {
    const res = await fetch(`http://localhost:5000/api/share/${token}`);

    const data = await res.json();
    console.log("API RESPONSE:", data);

    setFileData(data.file || data);

  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false); // ✅ THIS WAS MISSING
  }
};

    fetchFile();

  }, [token]);



  const handleDecrypt = () => {
    console.log("ENCRYPTED:", fileData.encryptedData);
console.log("SALT:", fileData.salt);
console.log("IV:", fileData.iv);
console.log("PASSWORD:", password);

    if (!password) {
      alert("Enter password");
      return;
    }

    try {

      let decryptedBase64;

try {
  decryptedBase64 = decryptData(
    fileData.encryptedData,
    password,
    fileData.salt,
    fileData.iv
  );
} catch {
  alert("Decryption failed");
  return;
}

      if (!decryptedBase64) {
        alert("Wrong password");
        return;
      }

      let base64Data = decryptedBase64;

      if (decryptedBase64.includes(",")) {
        base64Data = decryptedBase64.split(",")[1];
      }

      const byteCharacters = atob(base64Data);

      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);

      const mimeType = fileData.fileName.endsWith(".pdf")
        ? "application/pdf"
        : fileData.fileName.endsWith(".png") || fileData.fileName.endsWith(".jpg")
        ? "image/png"
        : "application/octet-stream";

      const blob = new Blob([byteArray], { type: mimeType });

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = fileData.fileName;

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

    } catch (err) {

      alert("Wrong password or corrupted file");

    }

  };



  if (loading) {
  return <Loader text="Preparing secure file..." />;
}

if (!fileData) {
  return <h2 style={{ textAlign: "center" }}>No file found</h2>;
}

if (fileData.message) {
  return <h2 style={{ textAlign: "center" }}>{fileData.message}</h2>;
}

  return (

  <div className="min-h-screen flex items-center justify-center bg-[#f6f8fc]">

    <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-md text-center">

      <h2 className="text-xl font-semibold mb-2">
        Secure Shared File
      </h2>

      <p className="text-gray-500 mb-4">
        {fileData.fileName}
      </p>

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg mb-4"
      />

      <button
        onClick={handleDecrypt}
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Decrypt & Download
      </button>

    </div>

  </div>
);



}

export default PublicShare;
