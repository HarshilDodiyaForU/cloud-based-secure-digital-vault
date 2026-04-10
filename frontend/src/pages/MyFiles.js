import { useEffect, useState } from "react";

function MyFiles() {

  const [files, setFiles] = useState([]);

  useEffect(() => {

    const fetchFiles = async () => {

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/files", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) setFiles(data);

    };

    fetchFiles();

  }, []);

  return (

    <div className="p-6 bg-[#f6f8fc] min-h-screen">

      {/* HEADER */}
      <h1 className="text-xl font-semibold mb-4">
        My Files ({files.length})
      </h1>

      {/* EMPTY STATE */}
      {files.length === 0 ? (

        <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-500">
          No files uploaded yet 📂
        </div>

      ) : (

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          {files.map((file) => {

            let icon = "📁";

            if (file.fileName.endsWith(".pdf")) icon = "📄";
            else if (file.fileName.endsWith(".png") || file.fileName.endsWith(".jpg") || file.fileName.endsWith(".jpeg")) icon = "🖼️";
            else if (file.fileName.endsWith(".txt")) icon = "📑";
            else if (file.fileName.endsWith(".mp4")) icon = "🎥";

            return (

              <div
                key={file._id}
                className="flex items-center justify-between px-6 py-4 border-b hover:bg-gray-50 transition"
              >

                {/* LEFT SIDE */}
                <div className="flex items-center gap-4">

                  <div className="text-xl">
                    {icon}
                  </div>

                  <div>
                    <p className="font-medium">
                      {file.fileName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {(file.fileSize / 1024).toFixed(2)} KB •{" "}
                      {new Date(file.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                </div>

                {/* RIGHT SIDE ACTIONS */}
                {/* <div className="flex gap-6 text-sm text-gray-400">

                  <button className="hover:text-blue-500 transition">
                    Download
                  </button>

                  <button className="hover:text-green-500 transition">
                    Share
                  </button>

                  <button className="hover:text-red-500 transition">
                    Delete
                  </button>

                </div> */}

              </div>

            );

          })}

        </div>

      )}

    </div>

  );

}

export default MyFiles;

