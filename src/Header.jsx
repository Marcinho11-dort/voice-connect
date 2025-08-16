import React from "react";
import "./App.css";
import logo from "./assets/logo.svg";
import MainBlock from "./MainBlock"; // Импорт компонента MainBlock

export default function Header({ dark, setDark }) {
  return (
    <header className="hdr">
      <div className="logo">
        <img src={logo} alt="Voice Connect Logo" height={40} />
      </div>
      <nav className="nav">
        <a href="#" className="act">Home</a>
        <a href="#">Services</a>
        <a href="#">About Us</a>
        <a href="#">Contact</a>
      </nav>
      <div className="phn">
        <button
          className="night-btn"
          style={{
            marginRight: "18px",
            background: dark ? "#222" : "#2563eb",
            color: "#fff",
            fontWeight: 600,
            border: "none",
            borderRadius: "8px",
            padding: "10px 22px",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(59,90,254,0.12)",
            fontSize: "1.5rem"
          }}
          onClick={() => setDark(v => !v)}
          aria-label={dark ? "Switch to day mode" : "Switch to night mode"}
        >
          {dark ? "☀️" : "🌙"}
        </button>
        <a href="tel:+1234567890" className="hdr-phn">
          <span className="phn-number">+1 234 567 890</span>
          </a>
      </div>
    </header>
  );
}

