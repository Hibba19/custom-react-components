import React, { useState, useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function ConfirmModal() {
  const [open, setOpen] = useState(false);
  const { theme } = useContext(ThemeContext);

  const styles = {
    pink: { background: "linear-gradient(135deg, #fdf2f8, #fce7f3)", color: "#831843" },
    dark: { background: "linear-gradient(135deg, #374151, #1f2937)", color: "white" },
    light: { background: "white", color: "#111827" },
  };

  return (
    <>
      <button
        style={{
          padding: "12px 24px",
          borderRadius: "30px",
          border: "none",
          background: "linear-gradient(135deg, #34D399, #059669)",
          color: "white",
          fontWeight: "600",
          cursor: "pointer",
          margin: "10px",
        }}
        onClick={() => setOpen(true)}
      >
        ✅ Open Confirm Modal
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              width: "350px",
              borderRadius: "20px",
              padding: "20px",
              ...styles[theme],
              textAlign: "center",
            }}
          >
            <h2>⚡ Confirmation</h2>
            <p>Are you sure you want to perform this action?</p>
            <div style={{ marginTop: "20px" }}>
              <button
                style={{
                  marginRight: "10px",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "25px",
                  background: "linear-gradient(135deg, #10B981, #059669)",
                  color: "white",
                  cursor: "pointer",
                }}
                onClick={() => {
                  alert("✅ Confirmed!");
                  setOpen(false);
                }}
              >
                Yes
              </button>
              <button
                style={{
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "25px",
                  background: "linear-gradient(135deg, #F87171, #DC2626)",
                  color: "white",
                  cursor: "pointer",
                }}
                onClick={() => setOpen(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
