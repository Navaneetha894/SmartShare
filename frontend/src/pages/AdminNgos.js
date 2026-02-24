import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminNgos() {
  const token = localStorage.getItem("token");
  const nav = useNavigate();
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/ngos", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setList(res.data));
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "black",
          fontWeight: "700",
          fontSize: "2rem",
        }}
      >
        NGOs
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {list.map(n => (
          <div
            key={n._id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <h3 style={{ margin: "0 0 10px 0", fontSize: "1.2rem", color: "#2196f3" }}>
              {n.name}
            </h3>
            <button
              onClick={() => nav(`/admin/ngo/${n._id}`)}
              style={{
                alignSelf: "flex-start",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#4caf50",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = "#45a049";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = "#4caf50";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              View
            </button>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "50px", color: "#888" }}>
          No NGOs found.
        </p>
      )}
    </div>
  );
}
