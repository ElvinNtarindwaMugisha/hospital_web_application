import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import DoctorsPage from './pages/DoctorsPage';
import AppointmentPage from './pages/AppointmentPage';
import AppointmentsList from './pages/AppointmentsList';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <nav className="navbar">
          <div className="navbar-brand">
            <h1>CareLink Hospital</h1>
          </div>
          <div className="navbar-links">
            <Link to="/" className="nav-link">Doctors</Link>
            <Link to="/appointments/new" className="nav-link">Book Appointment</Link>
            <Link to="/appointments" className="nav-link">Appointments List</Link>
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<DoctorsPage />} />
            <Route path="/appointments/new" element={<AppointmentPage />} />
            <Route path="/appointments" element={<AppointmentsList />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
