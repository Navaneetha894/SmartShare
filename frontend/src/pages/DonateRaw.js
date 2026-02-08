// frontend/src/pages/DonateRaw.js
import React, { useState } from 'react';
import api from '../api';
import rawBg from '../assets/raw-bg.jpg';

const DonateRaw = () => {
  const [form, setForm] = useState({
    itemName: '',
    quantityKg: '',
    city: '',
    state: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/api/donations/raw', {
        ...form,
        quantityKg: Number(form.quantityKg),
      });
      setMessage('Raw item donation submitted successfully!');
      setForm({ itemName: '', quantityKg: '', city: '', state: '' });
    } catch (err) {
      console.error(err);
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="form-page" style={{ backgroundImage: `url(${rawBg})` }}>
      <div className="overlay" />
      <div className="form-container">
        <h2>Donate Raw Items</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Item Name:
            <input
              type="text"
              name="itemName"
              value={form.itemName}
              onChange={handleChange}
              placeholder="e.g., Rice"
              required
            />
          </label>

          <label>
            Item Quantity (in kg):
            <input
              type="number"
              name="quantityKg"
              value={form.quantityKg}
              onChange={handleChange}
              min="1"
              required
            />
          </label>

          <label>
            City:
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            State:
            <input
              type="text"
              name="state"
              value={form.state}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Donate</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default DonateRaw;
