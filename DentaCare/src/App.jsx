import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Services from './Components/Services'
import Servicesoffered from './Components/Servicesoffered'
import Doctors from './Components/Doctors'
import Testimonials from './Components/Testimonials'
import Blog from './Components/Blog'
import Questions from './Components/Questions'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

const App = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <Services />
    <Servicesoffered />
    <Doctors />
    <Testimonials />
    <Blog />
    <Questions />
    <Contact />
    <Footer />
    </>
  )
}

export default App