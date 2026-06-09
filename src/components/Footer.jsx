import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo">
              <span className="logo-icon">🌊</span>
              <span>Coastal Haven</span>
            </div>
            <p>Luxury redefined at the edge of the ocean.</p>
              <div className="social-links">
              <a href="https://www.instagram.com/coastalhaven" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
              <a href="https://www.facebook.com/coastalhaven" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
              <a href="https://twitter.com/coastalhaven" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>
              <a href="mailto:stay@coastalhaven.com" aria-label="Email">📧</a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#rooms">Rooms</a>
            <a href="#amenities">Amenities</a>
            <a href="#gallery">Gallery</a>
            <a href="#offers">Offers</a>
          </div>
          
          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 123 Coastal Highway, Malibu, CA</p>
            <p>📞 +1 (888) 123-4567</p>
            <p>✉️ stay@coastalhaven.com</p>
          </div>
          
          <div className="footer-col">
            <h4>Newsletter</h4>
            <div className="newsletter">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Coastal Haven. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer