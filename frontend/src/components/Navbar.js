import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    setUserName(localStorage.getItem("userName"));
    setUserRole(localStorage.getItem("userRole"));
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => (location.pathname === path ? "active" : "");

  // ===================== STYLES =====================
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 25px",
      backgroundColor: "#000",
      color: "#fff",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    },
    brand: {
      fontSize: "1.6rem",
      fontWeight: "700",
      cursor: "pointer"
    },
    links: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      flexWrap: "wrap"
    },
    link: {
      color: "#fff",
      textDecoration: "none",
      fontWeight: "500",
      padding: "6px 12px",
      borderRadius: "6px",
      transition: "all 0.2s ease",
      cursor: "pointer"
    },
    linkActive: {
      backgroundColor: "rgba(255,255,255,0.2)"
    },
    username: {
      fontWeight: "500",
      marginLeft: "10px",
      color: "#fff"
    },
    button: {
      padding: "6px 14px",
      borderRadius: "6px",
      border: "none",
      cursor: "pointer",
      fontWeight: "500",
      backgroundColor: "#fff",
      color: "#000",
      transition: "all 0.2s ease"
    }
  };

  // ===================== LINK & BUTTON RENDER =====================
  const renderLink = (to, label) => (
    <Link
      to={to}
      style={{
        ...styles.link,
        ...(isActive(to) ? styles.linkActive : {})
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")}
      onMouseLeave={(e) =>
        (e.currentTarget.style.backgroundColor = isActive(to) ? "rgba(255,255,255,0.2)" : "transparent")
      }
    >
      {label}
    </Link>
  );

  const renderLogoutButton = () => (
    <button
      style={styles.button}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0e0e0")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
      onClick={handleLogout}
    >
      Logout
    </button>
  );

  // ================= LANDING PAGE NAVBAR =================
  if (!userRole && location.pathname === "/") {
    return (
      <nav style={styles.navbar}>
        <div style={styles.brand}>SmartShare</div>
        <div style={styles.links}>
          {renderLink("/login", "Login")}
          {renderLink("/register", "Register")}
        </div>
      </nav>
    );
  }

  // ================= ADMIN =================
  if (userRole === "admin") {
    return (
      <nav style={styles.navbar}>
        <div style={styles.brand}>SmartShare Admin</div>
        <div style={styles.links}>
          {renderLink("/home", "Home")}
          {renderLogoutButton()}
        </div>
      </nav>
    );
  }

  // ================= NGO =================
  if (userRole === "ngo") {
    return (
      <nav style={styles.navbar}>
        <div style={styles.brand}>SmartShare</div>
        <div style={styles.links}>
          {renderLink("/home", "Home")}
          {renderLink("/requests", "Donation Requests")}
          <span style={styles.username}>Hello {userName}</span>
          {renderLogoutButton()}
        </div>
      </nav>
    );
  }

  // ================= DONOR =================
  if (userRole === "donor") {
    return (
      <nav style={styles.navbar}>
        <div style={styles.brand}>SmartShare</div>
        <div style={styles.links}>
          {renderLink("/home", "Home")}
          {renderLink("/donate-cooked", "Donate Cooked")}
          {renderLink("/donate-raw", "Donate Raw")}
          <span style={styles.username}>Hello {userName}</span>
          {renderLogoutButton()}
        </div>
      </nav>
    );
  }

  return null;
}
