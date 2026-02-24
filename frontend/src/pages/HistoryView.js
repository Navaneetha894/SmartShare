import React, { useEffect, useState } from "react";

export default function HistoryView({ url, title, label }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(url, {
      headers: { Authorization: "Bearer " + localStorage.getItem("token") },
    })
      .then((r) => r.json())
      .then(setData)
      .catch((err) => console.error(err));
  }, [url]);

  return (
    <div style={{ width: "100%" }}>
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "1.8rem",
          fontWeight: "700",
          color: "#333",
        }}
      >
        {title}
      </h2>

      {data.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888", marginTop: "50px" }}>
          No records found.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {data.map((d) => (
            <div
              key={d._id}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "default",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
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
              <div style={{ fontWeight: "600", fontSize: "1.1rem", color: "#4caf50" }}>
                {d.mealType || d.itemName}
              </div>
              <div style={{ color: "#555" }}>
                <strong>City:</strong> {d.city}
              </div>
              <div style={{ color: "#555" }}>
                <strong>Status:</strong> {d.status}
              </div>
              <div style={{ color: "#555" }}>
                <strong>Date:</strong> {new Date(d.createdAt).toLocaleDateString()}
              </div>

              {label === "ngo" && (
                <div style={{ color: "#555" }}>
                  <strong>NGO:</strong> {d.acceptedBy ? d.acceptedBy.name : "Not accepted"}
                </div>
              )}

              {label === "donor" && (
                <div style={{ color: "#555" }}>
                  <strong>Donor:</strong> {d.donorId ? d.donorId.name : "Unknown"}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
