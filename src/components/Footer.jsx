import React from 'react'
import '../styles/footer.css'

const Footer = ({ data }) => {
  const currentYear = new Date().getFullYear()
  const brand = data?.brand || {}
  const location = data?.location || {}
  
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Rooms", href: "#rooms" },
    { name: "Amenities", href: "#amenities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Offers", href: "#offers" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#location" }
  ]

  const contactInfo = [
    { icon: "fas fa-map-marker-alt", text: location.address || "Diani Beach Road, Diani, Kenya", link: null },
    { icon: "fas fa-phone-alt", text: location.phone || "+254 700 123 456", link: `tel:${location.phone}` },
    { icon: "fas fa-envelope", text: location.email || "stay@coastalhaven.co.ke", link: `mailto:${location.email}` },
    { icon: "fab fa-whatsapp", text: "Chat on WhatsApp", link: `https://wa.me/${brand.whatsappNumber || "254700123456"}` }
  ]

  const socialLinks = [
    { icon: "fab fa-facebook-f", url: "https://facebook.com", name: "Facebook" },
    { icon: "fab fa-instagram", url: "https://instagram.com", name: "Instagram" },
    { icon: "fab fa-twitter", url: "https://twitter.com", name: "Twitter" },

    { icon: "fab fa-youtube", url: "https://youtube.com", name: "YouTube" },
    { icon: "fab fa-linkedin-in", url: "https://linkedin.com", name: "LinkedIn" }
  ]

  const newsletterSubscribe = (e) => {
    e.preventDefault()
    const email = e.target.querySelector('input[type="email"]').value
    if (email) {
      alert(`Thank you for subscribing! We'll send updates to ${email}`)
      e.target.reset()
    }
  }

  return (
    <footer className="footer">
      <div className="footer-bg-overlay"></div>
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col">
            <div className="footer-logo">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.logoAlt || brand.name} className="footer-logo-img" />
              ) : (
                <i className="fas fa-hotel"></i>
              )}
              <span>{brand.name || "Coastal Haven"}</span>
            </div>
            <p className="footer-description">
              Experience luxury redefined along Kenya's stunning coastline. 
              Your perfect getaway awaits with world-class amenities and breathtaking ocean views.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={social.name}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>
                    <i className="fas fa-chevron-right"></i> {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <i className={item.icon}></i>
                  {item.link ? (
                    <a href={item.link}>{item.text}</a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p className="newsletter-text">
              Subscribe to get special offers, exclusive deals, and travel inspiration.
            </p>
            <form onSubmit={newsletterSubscribe} className="newsletter-form">
              <div className="newsletter-input-group">
                <i className="fas fa-envelope"></i>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  required
                />
              </div>
              <button type="submit" className="newsletter-btn">
                Subscribe <i className="fas fa-paper-plane"></i>
              </button>
            </form>
            <p className="newsletter-note">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} {brand.name || "Coastal Haven"}. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="separator">|</span>
              <a href="#terms">Terms of Service</a>
              <span className="separator">|</span>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
          <div className="footer-payment">
            <i className="fab fa-cc-visa"></i>
            <i className="fab fa-cc-mastercard"></i>
            <i className="fab fa-cc-amex"></i>
            <i className="fab fa-cc-paypal"></i>
            <i className="fab fa-cc-discover"></i>
            <i className="fab fa-cc-stripe"></i>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer