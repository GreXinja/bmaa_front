import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <div className="nav-logo">
            <span>🔖</span> BookmarkHub
          </div>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a 
                  href="/" 
                  className={activeTab === 'home' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('home');
                  }}
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a 
                  href="/dashboard" 
                  className={activeTab === 'dashboard' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('dashboard');
                  }}
                >
                  Dashboard
                </a>
              </li>
              <li className="nav-item">
                <a 
                  href="/about" 
                  className={activeTab === 'about' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('about');
                  }}
                >
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a 
                  href="/login" 
                  className={activeTab === 'login' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('login');
                  }}
                >
                  Login
                </a>
              </li>
              <li className="nav-item">
                <a 
                  href="/signup" 
                  className={activeTab === 'signup' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('signup');
                  }}
                >
                  Sign Up
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;