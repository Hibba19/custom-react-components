import React from "react";

export default function AlertButton() {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #FBBF24, #F59E0B)",
        color: "#111",
        padding: "12px 28px",
        border: "none",
        borderRadius: "30px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        margin: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        transition: "all 0.3s ease-in-out",
      }}
      onMouseOver={(e) => {
        e.target.style.transform = "rotate(-3deg) scale(1.05)";
      }}
      onMouseOut={(e) => {
        e.target.style.transform = "rotate(0deg) scale(1)";
      }}
      onClick={() => alert("⚠️ Alert Button Pressed!")}
    >
      Alert Button
    </button>
  );
}
