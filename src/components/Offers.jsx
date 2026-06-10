import React from 'react'
import '../styles/offers.css'

const Offers = ({ data }) => {
  // Dummy offers data (you can move this to JSON later)
  const offers = [
    {
      id: 1,
      title: "Early Bird Special",
      subtitle: "Book 30 days in advance",
      discount: "25% OFF",
      originalPrice: "$899",
      discountedPrice: "$674",
      description: "Plan ahead and save big on your coastal getaway. Includes complimentary breakfast.",
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
      validUntil: "December 31, 2024",
      badge: "Limited Time",
      features: ["Free Breakfast", "Flexible Cancellation", "Welcome Drink"]
    },
    {
      id: 2,
      title: "Honeymoon Paradise",
      subtitle: "Perfect for couples",
      discount: "20% OFF",
      originalPrice: "$1499",
      discountedPrice: "$1199",
      description: "Romantic getaway with special amenities for newlyweds. Create unforgettable memories.",
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800",
      validUntil: "March 31, 2025",
      badge: "Most Popular",
      features: ["Champagne & Chocolates", "Couples Spa", "Late Checkout"]
    },
    {
      id: 3,
      title: "Family Fun Package",
      subtitle: "Perfect for family vacations",
      discount: "15% OFF",
      originalPrice: "$1199",
      discountedPrice: "$1019",
      description: "Bring the whole family! Kids stay and eat free with this special package.",
      image: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800",
      validUntil: "January 15, 2025",
      badge: "Family Favorite",
      features: ["Kids Stay Free", "Family Activities", "Kids Meal Plan"]
    }
  ]

  const sectionTag = data?.offers?.sectionTag || "EXCLUSIVE DEALS"
  const title = data?.offers?.title || "Special"
  const highlightText = data?.offers?.highlightText || "Offers"
  const subtitle = data?.offers?.subtitle || "Limited time packages for your perfect stay"

  return (
    <section id="offers" className="offers">
      <div className="offers-container">
        <div className="offers-header">
          <span className="offers-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="offers-subtitle">{subtitle}</p>
        </div>

        <div className="offers-grid">
          {offers.map((offer) => (
            <div key={offer.id} className="offer-card">
              <div className="offer-image-wrapper">
                <img src={offer.image} alt={offer.title} />
                <div className="offer-badge">{offer.badge}</div>
                <div className="offer-discount">{offer.discount}</div>
              </div>
              
              <div className="offer-content">
                <h3 className="offer-title">{offer.title}</h3>
                <p className="offer-subtitle">{offer.subtitle}</p>
                <p className="offer-description">{offer.description}</p>
                
                <div className="offer-features">
                  {offer.features.map((feature, i) => (
                    <span key={i} className="offer-feature">
                      <i className="fas fa-check"></i> {feature}
                    </span>
                  ))}
                </div>
                
                <div className="offer-price-row">
                  <div className="price-info">
                    <span className="original-price">{offer.originalPrice}</span>
                    <span className="discounted-price">{offer.discountedPrice}</span>
                    <span className="price-night">/night</span>
                  </div>
                  <div className="valid-date">
                    <i className="far fa-calendar-alt"></i> Valid until {offer.validUntil}
                  </div>
                </div>
                
                <button className="offer-btn">
                  Book This Offer <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="offers-footer">
          <p className="terms">*Terms and conditions apply. Contact us for more details.</p>
        </div>
      </div>
    </section>
  )
}

export default Offers