import { useParams } from "react-router-dom";
import HistoryView from "./HistoryView";

export default function AdminNgoHistory() {
  const { id } = useParams();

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
          color: "#149114",
          fontWeight: "700",
          fontSize: "2rem",
        }}
      >
        NGO Pickup History
      </h2>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          background: "#fff",
          color:"black",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
        }}
      >
        <HistoryView
          title="NGO History"
          label="donor"
          url={`http://localhost:5000/api/admin/history/ngo/${id}`}
        />
      </div>

      {/*
        Optional: You can add a back button here 
        <button style={backButtonStyle} onClick={() => navigate(-1)}>Go Back</button>
      */}
    </div>
  );
}
