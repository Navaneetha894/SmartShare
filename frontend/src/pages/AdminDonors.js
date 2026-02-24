import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";

export default function AdminDonors() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users", {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") }
    })
    .then(r => r.json())
    .then(data => setUsers(data.filter(u => u.role === "donor")));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>Donors</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {users.map(u => (
          <div
            key={u._id}
            onClick={() => navigate(`/admin/donor/${u._id}`)}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.3s, box-shadow 0.3s",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <h3 style={{ margin: 0, fontSize: "1.2rem", color: "#4caf50" }}>{u.name}</h3>
            <p style={{ margin: "5px 0 0 0", color: "#555" }}>{u.email}</p>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "50px", color: "#888" }}>No donors found.</p>
      )}
    </div>
  );
}
