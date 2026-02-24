import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import homeBg from '../assets/home.jpg';

const Home = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole");

  // 🔐 PROTECT HOME PAGE
  useEffect(() => {
    if (!role) {
      navigate("/");
    }
  }, [role, navigate]);

  // Role-specific quotes
  const roleQuotes = {
    admin: "Manage and empower communities with SmartShare Admin",
    donor: "Turn surplus food into hope for those in need",
    ngo: "Connecting donors with communities to fight hunger",
  };

  const quote = roleQuotes[role] || "Serving communities, one plate at a time";

  return (
    <div
      className="hero-section"
      style={{
        backgroundImage: `url(${homeBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Dark overlay */}
      <div
        className="overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)",
          zIndex: 1,
        }}
      />

      {/* Hero content */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          color: "#fff",
          maxWidth: "800px",
          padding: "20px",
        }}
      >
        <h1 style={{
          fontSize: "3rem",
          marginBottom: "30px",
          fontWeight: "700",
          lineHeight: "1.2",
        }}>
          {quote}
        </h1>

        <div
          className="hero-buttons"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "15px",
          }}
        >
          {/* ================= ADMIN ================= */}
          {role === "admin" && (
            <>
              <button style={buttonStyle} onClick={()=>navigate("/admin")}>View Dashboard</button>
              <button style={buttonStyle} onClick={()=>navigate("/admin/donors")}>View Donors</button>
              <button style={buttonStyle} onClick={()=>navigate("/admin/ngos")}>View NGOs</button>
            </>
          )}

          {/* ================= DONOR ================= */}
          {role === "donor" && (
            <>
              <button style={buttonStyle} onClick={()=>navigate("/donate-cooked")}>Donate Cooked Food</button>
              <button style={buttonStyle} onClick={()=>navigate("/donate-raw")}>Donate Raw Items</button>
              <button style={buttonStyle} onClick={()=>navigate("/donor/history")}>My Donations</button>
            </>
          )}

          {/* ================= NGO ================= */}
          {role === "ngo" && (
            <>
              <button style={buttonStyle} onClick={()=>navigate("/requests")}>Donation Requests</button>
              <button style={buttonStyle} onClick={()=>navigate("/ngo/history")}>Pickup History</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Common button style
const buttonStyle = {
  backgroundColor: "#4caf50",
  color: "#fff",
  border: "none",
  padding: "12px 25px",
  borderRadius: "8px",
  fontSize: "1rem",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
};

// Hover effect
document.addEventListener("mouseover", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.style.transform = "translateY(-3px)";
    e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
  }
});

document.addEventListener("mouseout", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
  }
});

export default Home;
