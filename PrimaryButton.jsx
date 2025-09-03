import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function PrimaryButton() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <button
        style={{
          background: "linear-gradient(135deg, #ec4899, #f9a8d4)", // pink
          color: "white",
          padding: "12px 28px",
          border: "none",
          borderRadius: "30px",
          margin: "10px",
          fontWeight: "600",
          cursor: "pointer",
        }}
        onClick={() => toggleTheme("pink")}
      >
        🌸 Pink Theme
      </button>

      <button
        style={{
          background: "linear-gradient(135deg, #1f2937, #111827)", // dark
          color: "white",
          padding: "12px 28px",
          border: "none",
          borderRadius: "30px",
          margin: "10px",
          fontWeight: "600",
          cursor: "pointer",
        }}
        onClick={() => toggleTheme("dark")}
      >
        🌑 Dark Theme
      </button>
    </div>
  );
}
