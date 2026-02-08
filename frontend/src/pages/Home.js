// frontend/src/pages/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import homeBg from '../assets/home.jpg';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      <div className="overlay" />
      <div className="hero-content">
        <h1>Serving communities, one plate at a time</h1>
        <p className="quote">
          "I think it's important to give back. It's important to be involved.
          It's important to be connected to those individuals who are less
          fortunate than you are. It's important to show them that you care."
          <br />- Kendrick Lamar
        </p>
        <div className="hero-buttons">
          <button onClick={() => navigate('/donate-cooked')}>
            Donate Cooked Food
          </button>
          <button onClick={() => navigate('/donate-raw')}>
            Donate Raw Items
          </button>
          <button onClick={() => navigate('/requests')}>
            Check Donation Requests
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
