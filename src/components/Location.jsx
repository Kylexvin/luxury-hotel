import React from 'react'
import '../styles/location.css'

const Location = ({ data }) => {
  const location = data?.location || {}
  const sectionTag = location.sectionTag || "FIND US"
  const title = location.title || "Our"
  const highlightText = location.highlightText || "Location"
  const subtitle = location.subtitle || "Perfectly situated along Kenya's stunning coastline"
  const nearby = location.nearby || []

  // Kenyan map coordinates for Diani Beach
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126945.92251575528!2d39.49817483077317!3d-4.308377335227912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184013c8b8e39f5f%3A0x7d5b9c9e5a9f9e5f!2sDiani%20Beach!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"

  return (
    <section id="location" className="location">
      <div className="location-container">
        <div className="location-header">
          <span className="location-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="location-subtitle">{subtitle}</p>
        </div>

        <div className="location-content">
          {/* Map Section */}
          <div className="location-map">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coastal Haven Hotel Location - Diani Beach Kenya"
            ></iframe>
            <div className="map-pin-overlay">
              <i className="fas fa-map-marker-alt"></i>
              <span>{location.address}</span>
            </div>
          </div>

          {/* Info Section */}
          <div className="location-info">
            <div className="address-card">
              <i className="fas fa-location-dot"></i>
              <div>
                <h4>Address</h4>
                <p>{location.address}</p>
                <a href={location.directionsLink} target="_blank" rel="noopener noreferrer" className="directions-link">
                  <i className="fas fa-directions"></i> Get Directions
                </a>
              </div>
            </div>

            <div className="contact-card">
              <i className="fas fa-phone-alt"></i>
              <div>
                <h4>Call Us</h4>
                <p>{location.phone}</p>
                <a href={`tel:${location.phone}`} className="contact-link">
                  <i className="fas fa-phone"></i> Call Now
                </a>
              </div>
            </div>

            <div className="email-card">
              <i className="fas fa-envelope"></i>
              <div>
                <h4>Email Us</h4>
                <p>{location.email}</p>
                <a href={`mailto:${location.email}`} className="contact-link">
                  <i className="fas fa-paper-plane"></i> Send Email
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Attractions */}
        <div className="nearby-section">
          <h3>Nearby Attractions</h3>
          <div className="nearby-grid">
            {nearby.map((place, index) => (
              <div key={index} className="nearby-item">
                <i className={place.icon}></i>
                <div>
                  <h4>{place.name}</h4>
                  <p>{place.distance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location