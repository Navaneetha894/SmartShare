import axios from "axios";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    if (localStorage.getItem("userRole") !== "admin") window.location = "/";
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } }).then((res) => setStats(res.data));
    axios.get("http://localhost:5000/api/admin/users", { headers: { Authorization: `Bearer ${token}` } }).then((res) => setUsers(res.data));
    axios.get("http://localhost:5000/api/admin/donations", { headers: { Authorization: `Bearer ${token}` } }).then((res) => setDonations(res.data));
    axios.get("http://localhost:7000/predict").then((res) => setPrediction(res.data.predicted_meals));
    axios.get("http://localhost:5000/api/admin/donation-trend", { headers: { Authorization: `Bearer ${token}` } }).then((res) => setTrend(res.data));
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/user/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px", color: "#333" }}>Admin Dashboard</h1>

      {/* Stats Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", marginBottom: "40px" }}>
        {[
          { label: "Users", value: stats.users, color: "#4caf50" },
          { label: "NGOs", value: stats.ngos, color: "#2196f3" },
          { label: "Donations", value: stats.donations, color: "#ff9800" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              flex: "1 1 200px",
              minWidth: "180px",
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
            }}
          >
            <div style={{ fontSize: "18px", color: "#666" }}>{stat.label}</div>
            <div style={{ fontSize: "28px", fontWeight: "bold", color: stat.color, marginTop: "5px" }}>{stat.value || 0}</div>
          </div>
        ))}
      </div>

      {/* AI Prediction */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "14px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          marginBottom: "40px",
          transition: "transform 0.3s, box-shadow 0.3s",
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
        <h2 style={{ color: "#4caf50", marginBottom: "15px" }}>AI Demand Prediction</h2>
        <p style={{ color: "#555", lineHeight: "1.5" }}>
          This value is generated using historical donation data and a machine learning model. It estimates upcoming food demand to help administrators plan distribution proactively.
        </p>
        <div style={{ fontSize: "24px", fontWeight: "bold", color: "#333" }}>
          {prediction ? prediction : "Loading prediction..."}
        </div>
      </div>

      {/* Donation Trend Chart */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "14px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          marginBottom: "40px",
          transition: "transform 0.3s, box-shadow 0.3s",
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
        <h2 style={{ color: "#2196f3", marginBottom: "20px" }}>Donation Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trend}>
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#2196f3" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Map */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "14px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          marginBottom: "40px",
          transition: "transform 0.3s, box-shadow 0.3s",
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
        <h2 style={{ color: "#ff9800", marginBottom: "20px" }}>Donation Locations</h2>
        <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: "400px", borderRadius: "10px" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {donations.map(
            (d) =>
              d.lat && (
                <Marker key={d._id} position={[d.lat, d.lng]}>
                  <Popup>
                    Type: {d.type}
                    <br />
                    City: {d.city}
                    <br />
                    Status: {d.status}
                  </Popup>
                </Marker>
              )
          )}
        </MapContainer>
      </div>

      {/* Users List */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "14px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          marginBottom: "40px",
          transition: "transform 0.3s, box-shadow 0.3s",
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
        <h2 style={{ color: "#9c27b0", marginBottom: "20px" }}>Users / NGOs</h2>
        {users.map((u) => (
          <div
            key={u._id}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 0",
              color:"black",
              borderBottom: "1px solid #eee",
            }}
          >
            <span>{u.name} | {u.email} | {u.role}</span>
            {u.role !== "admin" && (
              <button
                onClick={() => deleteUser(u._id)}
                style={{
                  background: "#f44336",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "background 0.3s, transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#d32f2f";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#f44336";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
