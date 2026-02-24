import React from "react";
import { useNavigate } from "react-router-dom";
import homeBg from "../assets/home.jpg";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${homeBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
      }}
    >
      {/* Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(120deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4))",
          zIndex: 1
        }}
      />

      {/* Glass Card */}
      <div
        style={{
          position: "relative",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(10px)",
          padding: "50px 40px",
          borderRadius: "20px",
          maxWidth: "750px",
          width: "90%",
          color: "white",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
          zIndex: 2,
          transition: "transform 0.3s ease, box-shadow 0.3s ease"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.45)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.35)";
        }}
      >
        <h1 style={{ fontSize: "48px", marginBottom: "15px", fontWeight: "700" }}>
          SmartShare
        </h1>

        <h3 style={{ fontWeight: "400", marginBottom: "30px", fontSize: "20px" }}>
          Turning surplus food into shared hope
        </h3>

        <p style={{ lineHeight: "1.8", marginBottom: "30px", fontSize: "16px" }}>
          SmartShare connects donors and NGOs to fight hunger and reduce food waste.
          Whether it’s cooked meals or raw groceries, your contribution reaches
          communities in need through real-time pickup coordination.
        </p>

        {/* Features */}
        <div style={{ textAlign: "left", marginBottom: "35px", fontSize: "16px" }}>
          <p>✔ Donate cooked or raw food easily</p>
          <p>✔ NGOs receive live pickup locations</p>
          <p>✔ Track donations & pickup history</p>
          <p>✔ Admin dashboard for transparency</p>
          <p>✔ Demand Prediction using AI</p>
        </div>

        <button
          onClick={() => navigate("/register")}
          style={{
            padding: "14px 35px",
            fontSize: "16px",
            borderRadius: "30px",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(90deg, #4caf50, #81c784)",
            color: "#fff",
            fontWeight: "600",
            transition: "transform 0.3s ease, box-shadow 0.3s ease"
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Get Started →
        </button>
      </div>
    </div>
  );
}
