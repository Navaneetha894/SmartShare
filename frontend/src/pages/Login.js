// src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.post('/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
localStorage.setItem('userName', res.data.user.name);
localStorage.setItem('userRole', res.data.user.role);

      setMessage('Login successful!');
      navigate('/');
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || 'Login failed. Try again.');
    }
  };

  return (
    <div className="page content">
      <div className="form-container" style={{ maxWidth: 400 }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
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
            />
          </label>

          <button type="submit">Login</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p style={{ marginTop: 10 }}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
