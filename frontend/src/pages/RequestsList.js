// src/pages/RequestsList.js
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
      const res = await api.get('/api/donations', {
        params: { status: 'pending' },
      });
      setDonations(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load donations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const role = localStorage.getItem('userRole');

    // only NGOs are allowed here
    if (role !== 'ngo') {
      navigate('/'); // redirect donors / not-logged-in users
      return;
    }

    fetchDonations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const acceptDonation = async (id) => {
    try {
      setError('');
      await api.patch(`/api/donations/${id}/accept`, {
        acceptedBy: ngoName || 'NGO',
      });
      // reload list after accepting
      fetchDonations();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          'Failed to accept donation. Only NGOs can accept.'
      );
    }
  };

  if (loading) {
    return (
      <div className="page content">
        <h2>Pending Donation Requests</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page content">
      <h2>Pending Donation Requests</h2>

      {error && <p className="message" style={{ color: 'salmon' }}>{error}</p>}

      <div className="ngo-name-input">
        <label>
          Your NGO / Orphanage name:
          <input
            type="text"
            value={ngoName}
            onChange={(e) => setNgoName(e.target.value)}
            placeholder="e.g., Helping Hands NGO"
          />
        </label>
      </div>

      {donations.length === 0 ? (
        <p>No pending requests right now.</p>
      ) : (
        <div className="cards">
          {donations.map((d) => (
            <div key={d._id} className="card">
              <h3>{d.type === 'cooked' ? 'Cooked Food' : 'Raw Item'}</h3>

              {d.type === 'cooked' ? (
                <>
                  <p>
                    <strong>Meal:</strong> {d.mealType}
                  </p>
                  <p>
                    <strong>Serves:</strong> {d.peopleCount} people
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Item:</strong> {d.itemName}
                  </p>
                  <p>
                    <strong>Quantity:</strong> {d.quantityKg} kg
                  </p>
                </>
              )}

              <p>
                <strong>Location:</strong> {d.city}, {d.state}
              </p>
              <p>
                <strong>Posted At:</strong>{' '}
                {new Date(d.createdAt).toLocaleString()}
              </p>

              <button onClick={() => acceptDonation(d._id)}>Accept</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestsList;
