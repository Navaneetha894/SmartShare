// src/components/Navbar.js
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');

 useEffect(() => {
  const name = localStorage.getItem('userName');
  const role = localStorage.getItem('userRole');
  if (name) setUserName(name);
  if (role) setUserRole(role);
}, [location.pathname]);


  const isActive = (path) =>
    location.pathname === path ? 'nav-link active' : 'nav-link';

  const handleLogout = () => {
    localStorage.removeItem('token');
localStorage.removeItem('userName');
localStorage.removeItem('userRole');

    setUserName('');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">SmartShare</div>
      <div className="navbar-links">
       <Link className={isActive('/')} to="/">Home</Link>
<Link className={isActive('/donate-cooked')} to="/donate-cooked">
  Donate Cooked Food
</Link>
<Link className={isActive('/donate-raw')} to="/donate-raw">
  Donate Raw Items
</Link>

{userRole === 'ngo' && (
  <Link className={isActive('/requests')} to="/requests">
    Donation Requests
  </Link>
)}


        {userName ? (
          <>
            <span className="nav-link">Hello {userName}</span>
            <button className="nav-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className={isActive('/login')} to="/login">
              Login
            </Link>
            <Link className={isActive('/register')} to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
