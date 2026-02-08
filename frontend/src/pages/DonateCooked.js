// frontend/src/pages/DonateCooked.js
import React, { useState } from 'react';
import api from '../api';
import cookedBg from '../assets/cooked-bg.jpg';

const DonateCooked = () => {
  const [form, setForm] = useState({
    mealType: '',
    peopleCount: '',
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
      await api.post('/api/donations/cooked', {
        ...form,
        peopleCount: Number(form.peopleCount),
      });
      setMessage('Donation submitted! We will connect it to nearby NGOs.');
      setForm({ mealType: '', peopleCount: '', city: '', state: '' });
    } catch (err) {
      console.error(err);
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div
      className="form-page"
      style={{ backgroundImage: `url(${cookedBg})` }}
    >
      <div className="overlay" />
      <div className="form-container">
        <h2>Donate Cooked Food</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Type of Meal:
            <input
              type="text"
              name="mealType"
              value={form.mealType}
              onChange={handleChange}
              placeholder="e.g., Veg Biryani"
              required
            />
          </label>

          <label>
            No. of People it can serve:
            <input
              type="number"
              name="peopleCount"
              value={form.peopleCount}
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

export default DonateCooked;
