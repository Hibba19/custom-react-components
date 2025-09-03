import React from "react";
import { ThemeProvider } from "./ThemeContext";
import PrimaryButton from "./components/PrimaryButton";
import SuccessButton from "./components/SuccessButton";
import DangerButton from "./components/DangerButton";
import OutlineButton from "./components/OutlineButton";
import AlertButton from "./components/AlertButton";
import TextCard from "./components/TextCard";
import ImageCard from "./components/ImageCard";
import ConfirmModal from "./components/ConfirmModal";
import InfoModal from "./components/InfoModal";

export default function App() {
  return (
    <ThemeProvider>
      <div
        style={{
          minHeight: "100vh",              // full screen
          width: "100%",
          background: "linear-gradient(135deg, #fdf2f8, #e0f2fe)",
          display: "flex",
          justifyContent: "center",        // center horizontally
          alignItems: "center",            // center vertically
        }}
      >
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "25px",
            padding: "20px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.85)",
            boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
          }}
        >
          {/* Title */}
          <h1 style={{ margin: 0 }}>🌟 React UI Components Library</h1>

          {/* Theme Switch Button */}
          <PrimaryButton />

          {/* All Other Buttons */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
            <SuccessButton />
            <DangerButton />
            <OutlineButton />
            <AlertButton />
          </div>

          {/* Cards Section */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "15px" }}>
            <TextCard />
            <ImageCard />
          </div>

          {/* Modals Section */}
          <div style={{ display: "flex", gap: "10px" }}>
            <ConfirmModal />
            <InfoModal />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
