import React from "react";
import logo from "../assets/logo.png"; // <-- place your logo in src/assets/logo.png

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <img src={logo} alt="App Logo" className="header-logo" />
          <h2 className="header-title">OCR Text Extraction</h2>
        </div>
      </div>
    </header>
  );
}
