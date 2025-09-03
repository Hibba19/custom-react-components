import React, { useState } from "react";

export default function InfoModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        style={{
          padding: "12px 24px",
          borderRadius: "30px",
          border: "none",
          background: "linear-gradient(135deg, #60A5FA, #2563EB)",
          color: "white",
          fontWeight: "600",
          cursor: "pointer",
          margin: "10px",
        }}
        onClick={() => setOpen(true)}
      >
        ℹ️ Open Info Modal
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
              background: "white",
              padding: "25px",
              borderRadius: "20px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
              textAlign: "center",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <h2 style={{ marginBottom: "15px", color: "#1E40AF" }}>
              📢 Information
            </h2>
            <p style={{ color: "#374151" }}>
              This is an informational modal. Use it to provide additional
              details or alerts to the user.
            </p>
            <button
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "25px",
                background: "linear-gradient(135deg, #F87171, #DC2626)",
                color: "white",
                cursor: "pointer",
                fontWeight: "500",
              }}
              onClick={() => setOpen(false)}
            >
              ❌ Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
