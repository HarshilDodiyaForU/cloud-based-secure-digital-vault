import { useState } from "react";
import { encryptData } from "../utils/encryption";
import zxcvbn from "zxcvbn";

function FileUpload({ uploadEncryptedFile }) {

  const [selectedFile, setSelectedFile] = useState(null);
  const [password, setPassword] = useState("");
  const [progress, setProgress] = useState(0);
  const [strength, setStrength] = useState(0);

  const handleUpload = async () => {

    if (!selectedFile || !password) {
      alert("Please select file and enter password");
      return;
    }

    const reader = new FileReader();

    reader.onload = async (e) => {

      const fileContent = e.target.result;

      // show encryption progress
      setProgress(25);

      const result = encryptData(fileContent, password);

      // uploading progress
      setProgress(60);

      await uploadEncryptedFile(
        selectedFile.name,
        result.encryptedData,
        result.salt,
        result.iv,
        selectedFile.size
      );

      setProgress(100);

      alert("Upload completed successfully");

      setTimeout(() => {
        setProgress(0);
      }, 800);

      setSelectedFile(null);
      setPassword("");
    };

    reader.readAsDataURL(selectedFile);

  };

  return (

    <div className="upload-section">

      <div
className="drop-zone"

onDragOver={(e)=>e.preventDefault()}

onDrop={(e)=>{
e.preventDefault();
setSelectedFile(e.dataTransfer.files[0]);
}}

>

<p>Drag & Drop File Here</p>

<input
type="file"
onChange={(e)=>setSelectedFile(e.target.files[0])}
/>

</div>

      <input
  type="password"
  placeholder="Enter Encryption Password"
  value={password}
  onChange={(e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    const result = zxcvbn(pwd);
    setStrength(result.score);
  }}
/>

<p>
  Password Strength:
  {["Weak","Fair","Good","Strong","Very Strong"][strength]}
</p>

<div style={{
  width: "100%",
  height: "8px",
  background: "#ddd",
  borderRadius: "5px",
  marginBottom: "10px"
}}>

  <div
    style={{
      width: `${(strength + 1) * 20}%`,
      height: "100%",
      background:
        strength < 2 ? "#ff4d4d" :
        strength < 3 ? "#ffa500" :
        "#4caf50",
      transition: "0.3s"
    }}
  />

</div>

      <button onClick={handleUpload}>
        🔐 Encrypt & Upload
      </button>

      {progress > 0 && (

        <div style={{
          width: "100%",
          background: "#ddd",
          marginTop: "10px",
          borderRadius: "6px",
          overflow: "hidden"
        }}>

          <div
            style={{
              width: `${progress}%`,
              height: "10px",
              background: "#4caf50",
              transition: "width 0.4s ease"
            }}
          />

        </div>

      )}

    </div>

  );
}

export default FileUpload;

