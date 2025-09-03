import React, { useState } from "react";

export default function ImageCard() {
  // 👇 3 images ka array
  const images = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb", // Nature
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", // Mountains
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470", // Lake
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // 👇 function to change image
  const handleImageClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div
      style={{
        width: "250px",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        margin: "10px",
        background: "white",
        cursor: "pointer",
        transition: "transform 0.2s",
      }}
      onClick={handleImageClick}
    >
      <img
        src={images[currentIndex]}   // 👈 Click hone par yahan image change hogi
        alt="Nature"
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      <div style={{ padding: "15px" }}>
        <h3 style={{ marginBottom: "10px" }}>Nature Beauty</h3>
        <p>Click on the image to explore different landscapes 🌿🏞️🌊</p>
      </div>
    </div>
  );
}
