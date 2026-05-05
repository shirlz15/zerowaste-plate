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
    role: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear message when user starts typing
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setMessage({ type: 'error', text: 'Full Name is required' });
      return false;
    }
    if (!formData.email.trim()) {
      setMessage({ type: 'error', text: 'Email is required' });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email' });
      return false;
    }
    if (!formData.password || formData.password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return false;
    }
    if (!formData.role) {
      setMessage({ type: 'error', text: 'Please select a role' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    // Validate form
    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      const signupData = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone || '',
        address: formData.address || '',
        role: formData.role
      };

      console.log('Sending signup data:', signupData);

      const response = await axios.post(
        'http://localhost:5000/api/auth/signup',
        signupData,
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 10000
        }
      );

      if (response.status === 201) {
        console.log('Signup successful:', response.data);
        
        setMessage({ 
          type: 'success', 
          text: '✓ Account created successfully! Redirecting...' 
        });

        // Store token and user info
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
      console.error('Signup error:', error);
      
      let errorMsg = 'Signup failed. Please try again.';
      
      if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMsg = error.response.data.error;
      } else if (error.message === 'Network Error') {
        errorMsg = 'Backend server is not running. Make sure "npm run dev" is running in backend folder.';
      } else if (error.code === 'ECONNABORTED') {
        errorMsg = 'Request timeout. Backend server may be down.';
      } else if (error.message) {
        errorMsg = error.message;
      }

      setMessage({ 
        type: 'error', 
        text: '✗ ' + errorMsg 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      {/* LEFT SIDE */}
      <div className="signup-left">
        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-left">
            <div className="logo">
              <span className="logo-icon">🌱</span>
              <span className="logo-text">ZeroWaste Plate</span>
            </div>
          </div>
          <ul className="nav-menu">
            <li><a href="#how">How It Works</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#impact">Impact</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="navbar-right">
            <span className="already-account">Already have an account?</span>
            <a href="/login" className="login-btn">Login</a>
          </div>
        </nav>

        {/* Background Image */}
        <div className="left-background">
          <div className="background-overlay"></div>
          
          {/* Text Content */}
          <div className="left-content">
            <div className="content-inner">
              <div className="tagline">
                <span className="tagline-icon">❌</span>
                <span>Don't waste it.</span>
              </div>
              <div className="tagline">
                <span className="tagline-icon">📦</span>
                <span>Donate it.</span>
              </div>
            </div>

            <h1 className="heading">
              Big Celebrations.<br />
              Zero Waste.<br />
              <span className="green-text">Full Plates.</span>
            </h1>

            <p className="description">
              We collect surplus food from weddings, events & restaurants and deliver it to people who need it.
            </p>

            <div className="features">
              <div className="feature-item">
                <div className="feature-icon">🌾</div>
                <h3>From Gatherings</h3>
                <p>We collect excess food from large events.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🍊</div>
                <h3>Safe & Verified</h3>
                <p>Hygienically packed and quality checked.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">❤️</div>
                <h3>To People in Need</h3>
                <p>Delivered to NGOs and communities.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="signup-right">
        <div className="form-card">
          <h2 className="form-title">Create Your Account</h2>
          <p className="form-subtitle">Join ZeroWaste Plate and be a part of the change.</p>

          {message.text && (
            <div className={`alert alert-${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-field">
              <span className="field-icon">👤</span>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <span className="field-icon">✉️</span>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field password-field">
              <span className="field-icon">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>

            <div className="form-field">
              <span className="field-icon">📞</span>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <span className="field-icon">📍</span>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <span className="field-icon">👥</span>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="role-select"
              >
                <option value="">Select Role</option>
                <option value="donor">I am a Donor</option>
                <option value="volunteer">I am a Volunteer</option>
              </select>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <button className="google-btn">
            <span className="google-icon">G</span>
            Sign up with Google
          </button>

          <p className="footer-text">
            By signing up, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy.</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;