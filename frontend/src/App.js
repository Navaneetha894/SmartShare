import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import Home from "./pages/Home";

import DonateCooked from "./pages/DonateCooked";
import DonateRaw from "./pages/DonateRaw";
import RequestsList from "./pages/RequestsList";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";

import DonorHistory from "./pages/DonorHistory";
import NgoHistory from "./pages/NgoHistory";

import AdminDonors from "./pages/AdminDonors";
import AdminNgos from "./pages/AdminNgos";
import AdminDonorHistory from "./pages/AdminDonorHistory";
import AdminNgoHistory from "./pages/AdminNgoHistory";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* LANDING */}
        <Route path="/" element={<Landing />} />

        {/* ROLE HOME */}
        <Route path="/home" element={<Home />} />

        {/* DONATIONS */}
        <Route path="/donate-cooked" element={<DonateCooked />} />
        <Route path="/donate-raw" element={<DonateRaw />} />
        <Route path="/requests" element={<RequestsList />} />

        {/* AUTH */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* USER HISTORY */}
        <Route path="/donor/history" element={<DonorHistory />} />
        <Route path="/ngo/history" element={<NgoHistory />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/donors" element={<AdminDonors />} />
        <Route path="/admin/ngos" element={<AdminNgos />} />

        {/* ADMIN VIEW PARTICULAR USER */}
        <Route path="/admin/donor/:id" element={<AdminDonorHistory />} />
        <Route path="/admin/ngo/:id" element={<AdminNgoHistory />} />

      </Routes>
    </>
  );
}

export default App;
