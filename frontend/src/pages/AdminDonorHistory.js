import { useParams } from "react-router-dom";
import HistoryView from "./HistoryView";

export default function AdminDonorHistory() {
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
          color: "#4caf50",
          fontWeight: "700",
          fontSize: "2rem",
        }}
      >
        Donation History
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
      >
        <HistoryView
          title="Donor History"
          label="ngo"
          url={`http://localhost:5000/api/admin/history/donor/${id}`}
        />
      </div>
    </div>
  );
}
