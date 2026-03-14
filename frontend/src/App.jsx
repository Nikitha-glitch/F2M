import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setIsLoggedIn(true)
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">🌾 Farm2Market</h1>
          <div className="nav-links">
            {isLoggedIn ? (
              <>
                <span className="user-greeting">Welcome, {user?.firstName}!</span>
                <button onClick={handleLogout} className="btn btn-logout">
                  Logout
                </button>
              </>
            ) : (
              <a href="/pages/auth-portal.html" className="btn btn-primary">
                Join Now
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Farm Fresh Directly to Your Supermarket</h2>
          <p>Connect farmers with supermarkets. Fresh produce, better prices, zero middlemen.</p>
          <div className="hero-buttons">
            <a href="/pages/auth-portal.html" className="btn btn-primary btn-large">
              Get Started
            </a>
            <button className="btn btn-secondary btn-large">Learn More</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Farm2Market?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast Delivery</h3>
            <p>Fresh produce delivered within 24 hours</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Better Prices</h3>
            <p>Fair pricing without middlemen</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Easy Analytics</h3>
            <p>Track sales and inventory in real-time</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payments</h3>
            <p>Safe and secure payment processing</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Ready</h3>
            <p>Access from any device, anytime</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Global Reach</h3>
            <p>Connect with buyers across regions</p>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="roles">
        <h2>Choose Your Role</h2>
        <div className="roles-grid">
          <div className="role-card farmer">
            <h3>👨‍🌾 For Farmers</h3>
            <ul>
              <li>✓ Sell directly to supermarkets</li>
              <li>✓ Get better prices</li>
              <li>✓ Reduce waste</li>
              <li>✓ Track orders easily</li>
            </ul>
            <a href="/pages/auth-portal.html?role=farmer" className="btn btn-primary">
              Register as Farmer
            </a>
          </div>
          <div className="role-card supermarket">
            <h3>🏪 For Supermarkets</h3>
            <ul>
              <li>✓ Source fresh produce</li>
              <li>✓ Better quality control</li>
              <li>✓ Manage inventory</li>
              <li>✓ Support local farmers</li>
            </ul>
            <a href="/pages/auth-portal.html?role=supermarket" className="btn btn-primary">
              Register as Supermarket
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats">
        <div className="stat-item">
          <h3>500+</h3>
          <p>Active Farmers</p>
        </div>
        <div className="stat-item">
          <h3>1,200+</h3>
          <p>Supermarkets</p>
        </div>
        <div className="stat-item">
          <h3>50,000+</h3>
          <p>Orders Completed</p>
        </div>
        <div className="stat-item">
          <h3>₹10Cr+</h3>
          <p>Total Transactions</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>Connecting farmers directly with supermarkets for a better supply chain.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#roles">How it Works</a></li>
              <li><a href="/pages/auth-portal.html">Sign Up</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@farm2market.com</p>
            <p>Phone: +91-XXXX-XXXX-XXX</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Farm2Market. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
