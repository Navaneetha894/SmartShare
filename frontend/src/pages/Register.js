// src/pages/Register.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'donor',        // 👈 default role
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.post('/api/auth/register', form);

      // save token + user info (including role)
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userName', res.data.user.name);
      localStorage.setItem('userRole', res.data.user.role);

      setMessage('Registered successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || 'Registration failed. Try again.'
      );
    }
  };

  return (
    <div className="page content">
      <div className="form-container" style={{ maxWidth: 400 }}>
        <h2>Create an Account</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password:
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </label>

          {/* 👇 NEW FIELD: choose Donor or NGO */}
          <label>
            I am a:
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: 4, border: 'none' }}
            >
              <option value="donor">Donor</option>
              <option value="ngo">NGO / Orphanage</option>
            </select>
          </label>

          <button type="submit">Register</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p style={{ marginTop: 10 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
