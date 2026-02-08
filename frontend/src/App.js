// frontend/src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DonateCooked from './pages/DonateCooked';
import DonateRaw from './pages/DonateRaw';
import RequestsList from './pages/RequestsList';
import Register from './pages/Register';
import Login from './pages/Login';


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate-cooked" element={<DonateCooked />} />
        <Route path="/donate-raw" element={<DonateRaw />} />
        <Route path="/requests" element={<RequestsList />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
</Routes>

    </>
  );
}

export default App;
