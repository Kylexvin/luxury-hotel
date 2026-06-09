import React from 'react'
import '../styles/rooms.css'

const Rooms = ({ data }) => {
  const rooms = data?.rooms?.items || []
  const sectionTag = data?.rooms?.sectionTag || "LUXURY STAYS"
  const title = data?.rooms?.title || "Curated Coastal"
  const highlightText = data?.rooms?.highlightText || "Accommodations"
  const subtitle = data?.rooms?.subtitle || "Each room designed to capture the essence of seaside serenity"

  return (
    <section id="rooms" className="rooms">
      <div className="container">
        {/* Section Header */}
        <div className="rooms-header">
          <span className="rooms-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="rooms-subtitle">{subtitle}</p>
        </div>
        
        {/* Rooms Layout Grid */}
        <div className="rooms-grid">
          {rooms.map(room => (
            <div key={room.id} className="room-card">
              
              {/* 1. Top Section: Image wrapper handling the interlocking badge geometry */}
              <div className="room-image-wrapper">
                <img src={room.image} alt={room.name} className="room-img" />
                
                {/* The deep teal badge nested into the shape cutout */}
                <div className="room-badge">
                  <span>{room.category || "Luxury Room"}</span>
                </div>
                
                {/* The white background cutout mask shape */}
                <div className="image-cutout-mask"></div>
              </div>
              
              {/* 2. Bottom Section: Content Container (The Body Flow) */}
              <div className="room-content-container">
                
                {/* Room Title comes first inside the body block */}
                <h3 className="room-title">{room.name}</h3>

                {/* Price & Rating Meta Row cleanly stacked below the title */}
                <div className="room-body-meta">
                  <div className="room-price">
                    <span className="price-amount">{room.price || '150'}</span>
                    <span className="price-period">/night</span>
                  </div>
                  <div className="room-rating">
                    <span className="star-icon">★</span>
                    <span className="rating-value">{room.rating || '5.0'}</span>
                  </div>
                </div>
                
                {/* Card Footer Line - Specifications/Features */}
                <div className="room-footer">
                  {room.features?.map((feature, i) => (
                    <div key={i} className="feature-item">
                      <span className="feature-text">{feature}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Rooms