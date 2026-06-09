import React, { useState } from 'react'
import '../styles/navbar.css'

const Navbar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const handleDropdown = (dropdownName) => {
    if (openDropdown === dropdownName) {
      setOpenDropdown(null)
    } else {
      setOpenDropdown(dropdownName)
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo from JSON - now using image instead of emoji */}
        <div className="logo">
          <img 
            src={data?.brand?.logo} 
            alt={data?.brand?.logoAlt || "Logo"} 
            className="logo-image"
          />
          <span className="logo-text">{data?.brand?.name || 'Hotel'}</span>
        </div>
        
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="#home">Home</a>
          
          {/* Accommodation with dropdown */}
          <div className="dropdown">
            <button 
              className="dropdown-btn"
              onClick={() => handleDropdown('accommodation')}
            >
              Accommodation <span className="dropdown-arrow">▼</span>
            </button>
            {openDropdown === 'accommodation' && (
              <div className="dropdown-content">
                <a href="#suites">Luxury Suites</a>
                <a href="#rooms">Ocean View Rooms</a>
                <a href="#villas">Private Villas</a>
                <a href="#penthouses">Penthouses</a>
              </div>
            )}
          </div>
          
          {/* Experience with dropdown */}
          <div className="dropdown">
            <button 
              className="dropdown-btn"
              onClick={() => handleDropdown('experience')}
            >
              Experience <span className="dropdown-arrow">▼</span>
            </button>
            {openDropdown === 'experience' && (
              <div className="dropdown-content">
                <a href="#spa">Spa & Wellness</a>
                <a href="#dining">Fine Dining</a>
                <a href="#activities">Water Sports</a>
                <a href="#events">Private Events</a>
                <a href="#tours">Guided Tours</a>
              </div>
            )}
          </div>
          
          {/* Photography with dropdown */}
          <div className="dropdown">
            <button 
              className="dropdown-btn"
              onClick={() => handleDropdown('photography')}
            >
              Photography <span className="dropdown-arrow">▼</span>
            </button>
            {openDropdown === 'photography' && (
              <div className="dropdown-content">
                <a href="#gallery">Hotel Gallery</a>
                <a href="#weddings">Wedding Photography</a>
                <a href="#events-photo">Event Coverage</a>
                <a href="#drone">Drone Shots</a>
              </div>
            )}
          </div>
          
          {/* Exclusive Deals with dropdown */}
          <div className="dropdown">
            <button 
              className="dropdown-btn"
              onClick={() => handleDropdown('deals')}
            >
              Exclusive Deals <span className="dropdown-arrow">▼</span>
            </button>
            {openDropdown === 'deals' && (
              <div className="dropdown-content">
                <a href="#seasonal">Seasonal Offers</a>
                <a href="#corporate">Corporate Packages</a>
                <a href="#honeymoon">Honeymoon Special</a>
                <a href="#longstay">Long Stay Discounts</a>
                <a href="#members">Members Only</a>
              </div>
            )}
          </div>
          
          <button className="book-btn">Book Now →</button>
        </div>
        
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar