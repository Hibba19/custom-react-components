import React from "react";

export default function OutlineButton() {
  return (
    <button
      style={{
        background: "transparent",
        color: "#3B82F6",
        padding: "12px 28px",
        border: "3px solid #3B82F6",
        borderRadius: "30px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        margin: "10px",
        transition: "all 0.3s ease-in-out",
      }}
      onMouseOver={(e) => {
        e.target.style.background = "#3B82F6";
        e.target.style.color = "white";
        e.target.style.transform = "scale(1.05)";
      }}
      onMouseOut={(e) => {
        e.target.style.background = "transparent";
        e.target.style.color = "#3B82F6";
        e.target.style.transform = "scale(1)";
      }}
      onClick={() => alert("🔲 Outline Button Clicked!")}
    >
      Outline Button
    </button>
  );
}
