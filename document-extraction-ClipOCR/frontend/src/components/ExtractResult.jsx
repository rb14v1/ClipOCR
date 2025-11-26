import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";

export default function ExtractResult({
  result,
  status,
  confidence,
  processingTime,
}) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [editableText, setEditableText] = useState(result);

  useEffect(() => {
    setEditableText(result);
  }, [result]);

  useEffect(() => {
    if (status.includes("Processing")) {
      setLoading(true);
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => (prev >= 95 ? prev : prev + 2));
      }, 200);
      return () => clearInterval(interval);
    }

    if (status.includes("Successful") || status.includes("Failed")) {
      setProgress(100);
      setTimeout(() => setLoading(false), 600);
    }
  }, [status]);

  const handleCopy = () => {
    navigator.clipboard.writeText(editableText);
    alert("Copied to clipboard!");
  };

  // ⭐ FINAL + CLEAN + SMART Excel Export
  const handleExportExcel = () => {
    const lines = editableText.split("\n");

    const keys = [];
    const values = [];

    lines.forEach((raw) => {
      let line = raw.trim();

      if (!line.includes(":")) return; // skip garbage

      // remove all leading or trailing colons
      line = line.replace(/^:+/, "").replace(/:+$/, "").trim();

      // normalize multiple spaces
      line = line.replace(/\s+/g, " ");

      // split properly
      const [rawKey, ...rest] = line.split(":");

      if (!rawKey || rest.length === 0) return;

      const key = rawKey.trim().replace(/^:+/, "").replace(/:+$/, "");
      const value = rest.join(":").trim().replace(/^:+/, "").replace(/:+$/, "");

      if (key && value) {
        keys.push(key);
        values.push(value);
      }
    });

    // Build horizontal Excel
    const worksheet = XLSX.utils.aoa_to_sheet([keys, values]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Extracted Data");

    XLSX.writeFile(workbook, "extracted_text.xlsx");
    alert("Clean Excel downloaded ✔");
  };

  return (
    <div className="result-section">
      <h3 className="section-title">Text Extraction</h3>

      <div className="status-card">
        {loading && (
          <div className="status-progress-bar">
            <div
              className="status-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
        <p>
          {status.includes("Successful") ? (
            <>
              <strong>Extraction Successful ✅</strong>
              <br />
              <span>
                Confidence: {confidence}% | Processing time: {processingTime}s
              </span>
            </>
          ) : (
            <span>{status || "Awaiting extraction..."}</span>
          )}
        </p>
      </div>

      <div className="textarea-container">
        <label>Extracted Text (Editable)</label>

        <textarea
          value={editableText}
          onChange={(e) => setEditableText(e.target.value)}
          placeholder="Extracted text will appear here..."
        ></textarea>

        <p className="hint">You can edit the extracted text before exporting.</p>
      </div>

      {result && (
        <div className="btn-group">
          <button className="copy-btn" onClick={handleCopy}>
            📋 Copy Text
          </button>

          <button className="pdf-btn" onClick={handleExportExcel}>
            📊 Export to Excel
          </button>
        </div>
      )}
    </div>
  );
}
