import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Rooms from './components/Rooms'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import websiteData from './data/websiteData.json'
import './styles/global.css'

function App() {
  return (
    <>
      <Navbar data={websiteData} />
      <Hero data={websiteData} />
      <Rooms data={websiteData} />
      <Amenities data={websiteData} />
      <Gallery data={websiteData} />
      <Footer />
    </>
  )
}

export default App