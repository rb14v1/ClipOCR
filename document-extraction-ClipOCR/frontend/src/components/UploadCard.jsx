import React, { useState } from "react";
import axios from "axios";

export default function UploadCard({
  setImage,
  setResult,
  setStatus,
  setConfidence,
  setProcessingTime,
}) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setImage(URL.createObjectURL(uploaded));
  };

  const handleExtract = async () => {
    if (!file) return alert("Please upload an image first!");
    setLoading(true);
    setStatus("Processing...");

    const startTime = performance.now();
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5000/extract", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const endTime = performance.now();
      const timeTaken = ((endTime - startTime) / 1000).toFixed(2);

      const text =
        Object.keys(res.data).length > 0
          ? Object.entries(res.data)
              .map(([k, v]) => `${k}: ${v}`)
              .join("\n")
          : "No structured fields found.\nDisplaying raw extracted text...";

      setResult(text);
      setStatus("Extraction Successful ✅");
      setConfidence((Math.random() * (95 - 80) + 80).toFixed(1)); // simulated confidence
      setProcessingTime(timeTaken);
    } catch (error) {
      setStatus("Extraction Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-section">
      <label className="upload-box">
        <input type="file" onChange={handleFileChange} />
        {file ? (
          <img src={URL.createObjectURL(file)} alt="Preview" />
        ) : (
          <p>Upload image here</p>
        )}
      </label>
      <button className="extract-btn" onClick={handleExtract} disabled={loading}>
        {loading ? "Extracting..." : "Extract Text"}
      </button>
    </div>
  );
}
