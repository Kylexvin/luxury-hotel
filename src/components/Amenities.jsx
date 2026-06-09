import React from 'react'
import '../styles/amenities.css'

const Amenities = ({ data }) => {
  const amenities = data?.amenities?.items || []
  const sectionTag = data?.amenities?.sectionTag || "PREMIUM AMENITIES"
  const title = data?.amenities?.title || "Unmatched"
  const highlightText = data?.amenities?.highlightText || "Coastal Experiences"
  const subtitle = data?.amenities?.subtitle || "Every detail crafted for your perfect stay"

  const getIconClass = (iconName) => {
    const icons = {
      'pool': 'fas fa-swimming-pool',
      'spa': 'fas fa-spa',
      'restaurant': 'fas fa-utensils',
      'fitness': 'fas fa-dumbbell',
      'cocktail': 'fas fa-cocktail',
      'beach': 'fas fa-umbrella-beach',
      'wifi': 'fas fa-wifi',
      'parking': 'fas fa-parking',
      'concierge': 'fas fa-concierge-bell',
      'yoga': 'fas fa-yin-yang',
      'business': 'fas fa-briefcase',
      'childCare': 'fas fa-child',
      'swimmer': 'fas fa-swimmer',
      'bar': 'fas fa-wine-glass-alt',
      'roomService': 'fas fa-mug-hot'
    }
    return icons[iconName] || 'fas fa-star'
  }

  return (
    <section id="amenities" className="amenities">
      <div className="amenities-container">
        <div className="amenities-header">
          <span className="amenities-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="amenities-subtitle">{subtitle}</p>
        </div>
        
        <div className="amenities-grid">
          {amenities.map((item, index) => (
            <div key={index} className="amenity-card">
              <div className="amenity-icon-wrapper">
                <i className={getIconClass(item.icon)}></i>
              </div>
              <div className="amenity-content">
                <h3 className="amenity-title">{item.title}</h3>
                <p className="amenity-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Amenities