import React, { useState, useRef, useEffect } from 'react'
import '../styles/hero.css'

const Hero = ({ data }) => {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [rooms, setRooms] = useState('1')
  const [isPlaying, setIsPlaying] = useState(false)
  const [showMusicText, setShowMusicText] = useState(true)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
      setShowMusicText(window.innerWidth > 480)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const openBookingModal = () => {
    setIsBookingModalOpen(true)
    document.body.style.overflow = 'hidden' // Prevent background scroll
  }

  const closeBookingModal = () => {
    setIsBookingModalOpen(false)
    document.body.style.overflow = 'auto' // Restore scroll
  }

  const handleBooking = () => {
    // Handle booking logic here
    console.log('Booking:', { checkIn, checkOut, guests, rooms })
    closeBookingModal()
  }

  return (
    <section className="hero">
      {/* Background Audio */}
      <audio ref={audioRef} loop>
        <source src="/music.mpeg" type="audio/mpeg" />
      </audio>

      <div className="hero-overlay"></div>
      <div 
        className="hero-background" 
        style={{backgroundImage: `url(${data?.hero?.backgroundImage || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1950&q=80'})`}}
      ></div>
      
      {/* Music Button */}
      <button className={`music-btn ${isPlaying ? 'playing' : ''}`} onClick={toggleMusic}>
        <span className="music-icon">{isPlaying ? '🎵' : '🎵'}</span>
        {showMusicText && (
          <span className="music-text">{isPlaying ? 'Playing' : 'Soft Music'}</span>
        )}
        <span className="music-wave">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      
      <div className="hero-content">
        <h1 className="hero-title">
          Where Ocean Meets <span className="highlight">Modern Luxury</span>
        </h1>
        <p className="hero-subtitle">
          Experience breathtaking coastal views, world-class amenities, 
          and contemporary design at the edge of paradise.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Explore Rooms</button>
          <button className="btn-secondary">View Offers →</button>
        </div>
      </div>
      
      {/* Desktop Booking Widget - Always visible */}
      {!isMobile && (
        <div className="booking-widget-long">
          <div className="booking-container">
            <div className="booking-field">
              <label>Check In</label>
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                placeholder="Add date"
              />
            </div>
            
            <div className="booking-field">
              <label>Check Out</label>
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                placeholder="Add date"
              />
            </div>
            
            <div className="booking-field">
              <label>Guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>
            
            <div className="booking-field">
              <label>Rooms</label>
              <select value={rooms} onChange={(e) => setRooms(e.target.value)}>
                <option value="1">1 Room</option>
                <option value="2">2 Rooms</option>
                <option value="3">3 Rooms</option>
                <option value="4">4 Rooms</option>
              </select>
            </div>
            
            <button className="booking-btn" onClick={handleBooking}>Check Availability →</button>
          </div>
        </div>
      )}
      
      {/* Mobile Booking Button - Triggers Modal */}
      {isMobile && (
        <>
          <button className="mobile-booking-trigger" onClick={openBookingModal}>
            <span className="trigger-icon">📅</span>
            <span className="trigger-text">Book Your Stay</span>
            <span className="trigger-arrow">→</span>
          </button>
          
          {/* Mobile Booking Modal */}
          {isBookingModalOpen && (
            <div className="booking-modal" onClick={closeBookingModal}>
              <div className="booking-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Book Your Stay</h3>
                  <button className="modal-close" onClick={closeBookingModal}>✕</button>
                </div>
                
                <div className="modal-body">
                  <div className="booking-field-modal">
                    <label>Check In</label>
                    <input 
                      type="date" 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      placeholder="Select date"
                    />
                  </div>
                  
                  <div className="booking-field-modal">
                    <label>Check Out</label>
                    <input 
                      type="date" 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      placeholder="Select date"
                    />
                  </div>
                  
                  <div className="booking-field-modal">
                    <label>Guests</label>
                    <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                    </select>
                  </div>
                  
                  <div className="booking-field-modal">
                    <label>Rooms</label>
                    <select value={rooms} onChange={(e) => setRooms(e.target.value)}>
                      <option value="1">1 Room</option>
                      <option value="2">2 Rooms</option>
                      <option value="3">3 Rooms</option>
                      <option value="4">4 Rooms</option>
                    </select>
                  </div>
                  
                  <button className="modal-booking-btn" onClick={handleBooking}>
                    Check Availability →
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Hero