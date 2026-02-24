import React, { useState, useEffect } from 'react';
import api from '../api';
import rawBg from '../assets/raw-bg.jpg';

const DonateRaw = () => {
  const [form, setForm] = useState({
    itemName: '',
    quantityKg: '',
    city: '',
    state: '',
    lat: '',
    lng: ''
  });

  const [message, setMessage] = useState('');

  // GET USER LOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(pos => {
      setForm(prev => ({
        ...prev,
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      }));
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/api/donations/raw', {
        ...form,
        quantityKg: Number(form.quantityKg)
      });

      setMessage('Raw donation submitted with location!');

      setForm({
        itemName: '',
        quantityKg: '',
        city: '',
        state: '',
        lat: form.lat,
        lng: form.lng
      });

    } catch {
      setMessage('Something went wrong');
    }
  };

  return (
    <div className="form-page" style={{ backgroundImage: `url(${rawBg})` }}>
      <div className="overlay" />

      <div className="form-container">
        <h2>Donate Raw Items</h2>

        <form onSubmit={handleSubmit}>

          <input name="itemName" placeholder="Item name" value={form.itemName} onChange={handleChange} required />

          <input name="quantityKg" type="number" placeholder="Quantity (kg)" value={form.quantityKg} onChange={handleChange} required />

          <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />

          <input name="state" placeholder="State" value={form.state} onChange={handleChange} required />

          <button>Donate</button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default DonateRaw;
