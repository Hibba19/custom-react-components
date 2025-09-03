import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function TextCard() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    pink: {
      background: "linear-gradient(135deg, #fdf2f8, #fce7f3)",
      color: "#9d174d",
    },
    dark: {
      background: "linear-gradient(135deg, #374151, #1f2937)",
      color: "white",
    },
    light: {
      background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
      color: "#0C4A6E",
    },
  };

  return (
    <div
      style={{
        width: "300px",
        padding: "20px",
        borderRadius: "20px",
        ...styles[theme],
        boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
        margin: "15px",
        transition: "all 0.3s ease",
      }}
    >
      <h2>🌟 Theme Based Card</h2>
      <p>
        This card changes its design according to the selected theme (Pink,
        Dark, or Light).
      </p>
    </div>
  );
}
