import React, { useState, useEffect } from 'react';
import api from '../api';
import cookedBg from '../assets/cooked-bg.jpg';

const DonateCooked = () => {
  const [form, setForm] = useState({
    mealType: '',
    peopleCount: '',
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
      await api.post('/api/donations/cooked', {
        ...form,
        peopleCount: Number(form.peopleCount)
      });

      setMessage('Donation submitted with location!');

      setForm({
        mealType: '',
        peopleCount: '',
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
    <div className="form-page" style={{ backgroundImage: `url(${cookedBg})` }}>
      <div className="overlay" />

      <div className="form-container">
        <h2>Donate Cooked Food</h2>

        <form onSubmit={handleSubmit}>

          <input name="mealType" placeholder="Meal type" value={form.mealType} onChange={handleChange} required />

          <input name="peopleCount" type="number" placeholder="People count" value={form.peopleCount} onChange={handleChange} required />

          <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />

          <input name="state" placeholder="State" value={form.state} onChange={handleChange} required />

          <button>Donate</button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
};

export default DonateCooked;
