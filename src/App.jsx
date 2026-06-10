import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Rooms from './components/Rooms'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Offers from './components/Offers'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import websiteData from './data/websiteData.json'
import './styles/global.css'

function App() {
  return (
    <>
      <Navbar data={websiteData} />
      <Hero data={websiteData} />
      <Rooms data={websiteData} />
      <Amenities data={websiteData} />
      <Offers data={websiteData} />
      <Gallery data={websiteData} />
      <Location data={websiteData} />
      <Reviews data={websiteData} />
      <Footer />
      <WhatsAppButton data={websiteData} />
    </>
  )
}

export default App