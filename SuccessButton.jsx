import React from "react";

export default function SuccessButton() {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #10B981, #059669)",
        color: "white",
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
        e.target.style.transform = "scale(1.1)";
      }}
      onMouseOut={(e) => {
        e.target.style.transform = "scale(1)";
      }}
      onClick={() => alert("✅ Success Button Clicked!")}
    >
      Success Button
    </button>
  );
}
