import React, { useState } from 'react'
import '../styles/gallery.css'

const Gallery = ({ data }) => {
  const [selected, setSelected] = useState(null)
  
  // Get data from JSON
  const images = data?.gallery?.images || []
  const sectionTag = data?.gallery?.sectionTag || "VISUAL JOURNEY"
  const title = data?.gallery?.title || "Coastal"
  const highlightText = data?.gallery?.highlightText || "Moments"
  const subtitle = data?.gallery?.subtitle || "Experience the beauty through our lens"

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div className="gallery-header">
          <span className="gallery-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="gallery-subtitle">{subtitle}</p>
        </div>
        
        <div className="gallery-grid">
          {images.map((img, i) => (
            <div key={i} className="gallery-item" onClick={() => setSelected(img)}>
              <img src={img} alt={`Gallery ${i+1}`} />
              <div className="gallery-overlay">
                <span className="zoom-icon">🔍</span>
                <span className="view-text">View Image</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Lightbox Modal */}
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selected} alt="Full size" />
            <button className="lightbox-close" onClick={() => setSelected(null)}>✕</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery