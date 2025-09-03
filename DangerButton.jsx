import React from "react";

export default function DangerButton() {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #EF4444, #B91C1C)",
        color: "white",
        padding: "12px 28px",
        border: "none",
        borderRadius: "30px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        margin: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        transition: "all 0.3s ease-in-out",
      }}
      onMouseOver={(e) => {
        e.target.style.transform = "scale(1.1) rotate(1deg)";
      }}
      onMouseOut={(e) => {
        e.target.style.transform = "scale(1) rotate(0)";
      }}
      onClick={() => alert("❌ Danger Button Clicked!")}
    >
      Danger Button
    </button>
  );
}
