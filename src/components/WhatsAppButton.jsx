import React from 'react'
import '../styles/whatsapp.css'

const WhatsAppButton = ({ data }) => {
  // Get WhatsApp number from JSON or use default
  const phoneNumber = data?.brand?.whatsappNumber || "254700123456"
  const hotelName = data?.brand?.name || "Coastal Haven"
  const message = `Hello! I'm interested in booking a room at ${hotelName}.`
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a 
      href={whatsappUrl} 
      className="whatsapp-float" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
      <span className="whatsapp-tooltip">Chat with us</span>
    </a>
  )
}

export default WhatsAppButton