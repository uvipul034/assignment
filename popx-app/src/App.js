import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './style.css';

// --- Screen Components ---

const WelcomeScreen = () => {
  return (
    <div className="screen">
      <div style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        {/* Placeholder for visual spacing in this specific design */}
      </div>
      <div className="welcome-footer">
        <h1 className="title">Welcome to PopX</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <Link to="/register" className="btn btn-primary">Create Account</Link>
        <Link to="/login" className="btn btn-secondary">Already Registered? Login</Link>
      </div>
    </div>
  );
};

const RegisterScreen = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen">
      <h1 className="title" style={{ marginTop: '20px' }}>Create your<br />PopX account</h1>

      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', flex: 1, marginTop: '30px' }}>
        <div className="form-group">
          <label>Full Name<span style={{ color: 'red' }}>*</span></label>
          <input type="text" defaultValue="Marry Doe" required />
        </div>

        <div className="form-group">
          <label>Phone number<span style={{ color: 'red' }}>*</span></label>
          <input type="tel" defaultValue="Marry Doe" required />
        </div>

        <div className="form-group">
          <label>Email address<span style={{ color: 'red' }}>*</span></label>
          <input type="email" defaultValue="Marry Doe" required />
        </div>

        <div className="form-group">
          <label>Password <span style={{ color: 'red' }}>*</span></label>
          <input type="password" defaultValue="Marry Doe" required />
        </div>

        <div className="form-group">
          <label>Company name</label>
          <input type="text" defaultValue="Marry Doe" />
        </div>

        <div className="radio-group-container">
          <span className="radio-group-label">Are you an Agency?<span style={{ color: 'red' }}>*</span></span>
          <div className="radio-options">
            <label className="radio-option">
              <input type="radio" name="agency" value="yes" defaultChecked /> Yes
            </label>
            <label className="radio-option">
              <input type="radio" name="agency" value="no" /> No
            </label>
          </div>
        </div>

        <div className="form-footer">
          <button type="submit" className="btn btn-primary">Create Account</button>
        </div>
      </form>
    </div>
  );
};

const LoginScreen = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate navigation to profile after login
    navigate('/profile');
  };

  return (
    <div className="screen">
      <h1 className="title" style={{ marginTop: '20px' }}>Signin to your<br />PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <form onSubmit={handleLogin} style={{ marginTop: '20px' }}>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" placeholder="Enter email address" required />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Enter password" required />
        </div>

        <button type="submit" className="btn btn-disabled">Login</button>
      </form>
    </div>
  );
};

const ProfileScreen = () => {
  return (
    <div className="screen profile-screen">
      <div className="profile-header-bar">
        Account Settings
      </div>

      <div className="profile-info">
        <div className="avatar-container">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80"
            alt="Profile"
            className="avatar"
          />
          <div className="camera-icon">
            📷
          </div>
        </div>
        <div className="user-details">
          <h3>Marry Doe</h3>
          <p>Marry@Gmail.Com</p>
        </div>
      </div>

      <div className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Mobile Viewport Simulator */}
        <div className="mobile-view">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}