import React, { useState } from "react";
import UploadCard from "./components/UploadCard";
import ExtractResult from "./components/ExtractResult";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./styles/App.css";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [processingTime, setProcessingTime] = useState(null);

  return (
    <div className="app">
      <Header />
      <main className="app-wrapper">
        <div className="page-container">
          <h1 className="title">Transform Handwriting into Digital Text</h1>
          
          <div className="main-card">
            <UploadCard
              setImage={setImage}
              setResult={setResult}
              setStatus={setStatus}
              setConfidence={setConfidence}
              setProcessingTime={setProcessingTime}
            />
            <ExtractResult
              image={image}
              result={result}
              status={status}
              confidence={confidence}
              processingTime={processingTime}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
