import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'donor', // default role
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
      navigate("/home");

    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || 'Registration failed. Try again.'
      );
    }
  };

  // Styles
  const styles = {
    page: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#fff',
      padding: '20px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    },
    card: {
      background: 'white',
      padding: '40px 30px',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      width: '100%',
      maxWidth: '400px',
      textAlign: 'center',
    },
    title: { fontSize: '28px', marginBottom: '10px', color: '#333' },
    subtitle: { fontSize: '14px', marginBottom: '30px', color: '#666' },
    formGroup: { marginBottom: '20px', textAlign: 'left' },
    label: { display: 'block', marginBottom: '5px', color: '#444', fontWeight: '500' },
    input: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      fontSize: '14px',
      transition: 'border 0.3s',
    },
    inputFocus: {
      borderColor: '#6B73FF',
      boxShadow: '0 0 5px rgba(107, 115, 255, 0.5)',
      outline: 'none',
    },
    select: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      fontSize: '14px',
      marginTop: '4px',
      transition: 'border 0.3s',
      background: 'white',
    },
    button: {
      width: '100%',
      padding: '12px',
      background: '#6B73FF',
      border: 'none',
      borderRadius: '8px',
      color: 'white',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background 0.3s',
    },
    buttonHover: {
      background: '#505DE0',
    },
    message: { marginTop: '15px', color: 'red', fontWeight: '500' },
    loginText: { marginTop: '20px', fontSize: '14px', color: '#555' },
    loginLink: { color: '#6B73FF', fontWeight: '600', textDecoration: 'none' },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create an Account</h2>
        <p style={styles.subtitle}>Sign up to start donating</p>

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          <div style={styles.formGroup}>
            <label style={styles.label}>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              minLength={6}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>I am a:</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={styles.select}
            >
              <option value="donor">Donor</option>
              <option value="ngo">NGO / Orphanage</option>
            </select>
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.currentTarget.style.background = '#505DE0')}
            onMouseOut={(e) => (e.currentTarget.style.background = '#6B73FF')}
          >
            Register
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        <p style={styles.loginText}>
          Already have an account?{' '}
          <Link to="/login" style={styles.loginLink}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
