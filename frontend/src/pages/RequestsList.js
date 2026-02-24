import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const RequestsList = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ngoName, setNgoName] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const fetchDonations = async () => {
    try {
      setError('');
      setLoading(true);

      const res = await api.get('/api/donations');
      const pending = res.data.filter(d => d.status === "pending");
      setDonations(pending);

    } catch (err) {
      console.error(err);
      setError('Failed to load donations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'ngo') {
      navigate('/');
      return;
    }
    fetchDonations();
    // eslint-disable-next-line
  }, []);

  const acceptDonation = async (id) => {
    try {
      setError('');
      await api.patch(`/api/donations/${id}/accept`, {
        acceptedBy: ngoName || 'NGO',
      });
      setDonations(prev => prev.filter(d => d._id !== id));
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || 'Failed to accept donation.'
      );
    }
  };

  // Styles
  const styles = {
    page: {
      padding: "30px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f5f7fa",
      minHeight: "100vh"
    },
    title: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#4caf50",
      fontWeight: "700",
      fontSize: "2rem"
    },
    error: {
      color: "salmon",
      fontWeight: "500",
      marginBottom: "15px",
      textAlign: "center"
    },
    cardsContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      maxWidth: "1000px",
      margin: "0 auto"
    },
    card: {
      background: "#fff",
      color: "#000",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s"
    },
    button: {
      background: "#22c55e",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "500",
      transition: "all 0.25s ease"
    }
  };

  if (loading) {
    return (
      <div style={styles.page}>
        <h2 style={styles.title}>Pending Donation Requests</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Pending Donation Requests</h2>
      {error && <p style={styles.error}>{error}</p>}

      {donations.length === 0 ? (
        <p style={{ textAlign: "center" }}>No pending requests right now.</p>
      ) : (
        <div style={styles.cardsContainer}>
          {donations.map((d) => (
            <div
              key={d._id}
              style={styles.card}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)";
              }}
            >
              <h3>{d.type === 'cooked' ? 'Cooked Food' : 'Raw Item'}</h3>

              {d.type === 'cooked' ? (
                <>
                  <p><strong>Meal:</strong> {d.mealType}</p>
                  <p><strong>Serves:</strong> {d.peopleCount} people</p>
                </>
              ) : (
                <>
                  <p><strong>Item:</strong> {d.itemName}</p>
                  <p><strong>Quantity:</strong> {d.quantityKg} kg</p>
                </>
              )}

              <p><strong>Location:</strong> {d.city}, {d.state}</p>
              <p><strong>Posted At:</strong> {new Date(d.createdAt).toLocaleString()}</p>

              <button
                style={styles.button}
                onClick={() => acceptDonation(d._id)}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#16a34a";
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(34,197,94,0.4)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "#22c55e";
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                onMouseDown={e => {
                  e.currentTarget.style.transform = "scale(0.95)";
                }}
                onMouseUp={e => {
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
              >
                Accept
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestsList;
