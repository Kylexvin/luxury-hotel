import React from 'react'
import '../styles/reviews.css'

const Reviews = ({ data }) => {
  // Dummy reviews data (you can move this to JSON later)
  const reviews = [
    {
      id: 1,
      name: "Loureen Gitagia",
      profileImage: "https://randomuser.me/api/portraits/women/68.jpg",
      date: "3 months ago",
      rating: 5,
      text: "Absolutely stunning hotel! The ocean views were breathtaking and the staff was incredibly welcoming. The infinity pool is a dream. Will definitely be coming back!",
      verified: true,
      helpful: 24
    },
    {
      id: 2,
      name: "Michael Chen",
      profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "2 months ago",
      rating: 5,
      text: "One of the best hotel experiences I've ever had. The rooms are spacious, clean, and beautifully designed. The private beach access was a huge plus. Highly recommend!",
      verified: true,
      helpful: 18
    },
    {
      id: 3,
      name: "Sarah Johnson",
      profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
      date: "1 month ago",
      rating: 4,
      text: "Beautiful property with amazing amenities. The spa treatment was divine and the restaurant food was exceptional. Only minor issue was slow check-in, but overall wonderful stay.",
      verified: true,
      helpful: 12
    }
  ]

  const sectionTag = data?.reviews?.sectionTag || "GUEST EXPERIENCES"
  const title = data?.reviews?.title || "What Our"
  const highlightText = data?.reviews?.highlightText || "Guests Say"
  const subtitle = data?.reviews?.subtitle || "Real stories from real guests"

  // Function to render stars with Font Awesome
  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i key={i} className={`fas fa-star ${i <= rating ? 'star-filled' : 'star-empty'}`}></i>
      )
    }
    return stars
  }

  return (
    <section id="reviews" className="reviews">
      <div className="reviews-container">
        <div className="reviews-header">
          <span className="reviews-tag">{sectionTag}</span>
          <h2>
            {title} <span className="highlight">{highlightText}</span>
          </h2>
          <p className="reviews-subtitle">{subtitle}</p>
        </div>

        <div className="reviews-stats">
          <div className="overall-rating">
            <div className="rating-number">4.9</div>
            <div className="rating-stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star-half-alt"></i>
            </div>
            <div className="rating-count">Based on 1,247 reviews</div>
          </div>
          <div className="google-badge">
            <i className="fab fa-google google-icon"></i>
            <span className="google-text">Google Reviews</span>
            <div className="google-rating">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <span>4.9</span>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <img src={review.profileImage} alt={review.name} className="profile-image" />
                <div className="reviewer-info">
                  <h4 className="reviewer-name">{review.name}</h4>
                  <div className="review-meta">
                    <div className="stars">{renderStars(review.rating)}</div>
                    <span className="review-date">
                      <i className="far fa-calendar-alt"></i> {review.date}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="verified-badge">
                <i className="fas fa-check-circle verified-icon"></i>
                <span className="verified-text">Verified Guest</span>
              </div>
              
              <p className="review-text">{review.text}</p>
              
              <div className="review-footer">
                <button className="helpful-btn">
                  <i className="far fa-thumbs-up"></i> Helpful ({review.helpful})
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-btn-wrapper">
          <button className="view-all-btn">
            View All Google Reviews <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Reviews