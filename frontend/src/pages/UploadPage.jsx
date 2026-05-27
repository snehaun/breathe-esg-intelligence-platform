import { useState } from "react";
import api from "../services/api";

function UploadPage() {

  const [file, setFile] = useState(null);

  const handleUpload = async () => {

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      await api.post(
  "data-sources/upload-csv/",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
);

alert("CSV uploaded successfully");

window.location.reload();

    } catch (error) {

      console.error(error);
      alert("Upload failed");

    }
  };

  return (

    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >

      <h2>Upload SAP CSV</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        style={{
          marginLeft: "15px",
          padding: "8px 15px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Upload
      </button>

    </div>
  );
}

export default UploadPage;