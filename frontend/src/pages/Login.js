import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // install react-icons if you haven't

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false); // for toggling password visibility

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
      navigate("/home");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || 'Login failed. Try again.');
    }
  };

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
    formGroup: { marginBottom: '20px', textAlign: 'left', position: 'relative' },
    label: { display: 'block', marginBottom: '5px', color: '#444', fontWeight: '500' },
    input: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      fontSize: '14px',
      transition: 'border 0.3s',
    },
    eyeIcon: {
      position: 'absolute',
      right: '10px',
      top: '38px',
      cursor: 'pointer',
      color: '#888',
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
    message: { marginTop: '15px', color: 'red', fontWeight: '500' },
    signupText: { marginTop: '20px', fontSize: '14px', color: '#555' },
    signupLink: { color: '#6B73FF', fontWeight: '600', textDecoration: 'none' },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to your account</p>
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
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
              type={showPassword ? 'text' : 'password'} // toggle type
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              style={styles.input}
            />
            <span
              style={styles.eyeIcon}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.currentTarget.style.background = '#505DE0')}
            onMouseOut={(e) => (e.currentTarget.style.background = '#6B73FF')}
          >
            Login
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        <p style={styles.signupText}>
          New here?{' '}
          <Link to="/register" style={styles.signupLink}>
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
