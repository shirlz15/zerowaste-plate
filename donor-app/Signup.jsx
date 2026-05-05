import React, { useState } from 'react';
import axios from 'axios';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'donor'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Validate form
      if (!formData.fullName || !formData.email || !formData.password || !formData.role) {
        setMessage({ 
          type: 'error', 
          text: 'Please fill in all required fields' 
        });
        setLoading(false);
        return;
      }

      // Prepare data for backend (backend expects 'name' not 'fullName')
      const signupData = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        address: formData.address,
        role: formData.role
      };

      // Call backend API
      const response = await axios.post(
        'http://localhost:5000/api/auth/signup',
        signupData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      // Success
      if (response.status === 201) {
        setMessage({ 
          type: 'success', 
          text: 'Account created successfully! Redirecting...' 
        });
        
        // Store token
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));

        // Reset form
        setFormData({
          fullName: '',
          email: '',
          password: '',
          phone: '',
          address: '',
          role: 'donor'
        });

        // Redirect after 2 seconds
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Signup failed';
      setMessage({ 
        type: 'error', 
        text: errorMsg 
      });
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    // Placeholder for Google signup
    alert('Google signup will be implemented soon');
  };

  return (
    <div className="signup-container">
      {/* LEFT SIDE - BACKGROUND & CONTENT */}
      <div className="signup-left">
        {/* Navbar */}
        <nav className="signup-navbar">
          <div className="navbar-logo">
            <span className="logo-icon">🌱</span>
            <span className="logo-text">ZeroWaste Plate</span>
          </div>
          <ul className="navbar-menu">
            <li><a href="#how">How It Works</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#impact">Impact</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="/login" className="navbar-login">Login</a>
        </nav>

        {/* Background Image with Overlay */}
        <div className="signup-background">
          <div className="background-overlay"></div>

          {/* Content */}
          <div className="signup-left-content">
            <h1 className="signup-heading">
              Big Celebrations. <br />
              Zero Waste. <br />
              <span className="text-green">Full Plates.</span>
            </h1>

            <p className="signup-description">
              We collect surplus food from weddings, events & restaurants 
              and deliver it to people who need it.
            </p>

            {/* Feature Cards */}
            <div className="feature-cards">
              <div className="feature-card">
                <div className="feature-icon">🌾</div>
                <h3>From Gatherings</h3>
                <p>We collect excess food from large events.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">✓</div>
                <h3>Safe & Verified</h3>
                <p>Hygienically packed and quality checked.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">❤️</div>
                <h3>To People in Need</h3>
                <p>Delivered to NGOs and communities.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - SIGNUP FORM */}
      <div className="signup-right">
        <div className="signup-card">
          <h2 className="signup-title">Create Your Account</h2>
          <p className="signup-subtitle">Join ZeroWaste Plate and be a part of the change.</p>

          {/* Alert Messages */}
          {message.text && (
            <div className={`alert alert-${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="signup-form">
            {/* Full Name */}
            <div className="form-group">
              <div className="form-icon">👤</div>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <div className="form-icon">✉️</div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="form-icon">🔒</div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <div className="form-icon">📞</div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {/* Address */}
            <div className="form-group">
              <div className="form-icon">📍</div>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            {/* Role Dropdown */}
            <div className="form-group">
              <div className="form-icon">👥</div>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="donor">Select Role - Donor</option>
                <option value="donor">Donor</option>
                <option value="volunteer">Volunteer</option>
              </select>
            </div>

            {/* Sign Up Button */}
            <button 
              type="submit" 
              className="btn-signup"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          {/* Divider */}
          <div className="form-divider">or</div>

          {/* Google Signup */}
          <button 
            type="button" 
            className="btn-google"
            onClick={handleGoogleSignup}
          >
            <span className="google-icon">🔍</span>
            Sign up with Google
          </button>

          {/* Terms */}
          <p className="terms-text">
            By signing up, you agree to our 
            <a href="/terms"> Terms of Service</a>
            {' '}and 
            <a href="/privacy"> Privacy Policy.</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;