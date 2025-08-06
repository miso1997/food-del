import React from 'react'
import Navbar from '../../components/Navbar'
import Header from '../../components/Header'
import Exploremenu from '../../components/Exploremenu'
import AppDownload from '../../components/AppDownload'
import Footer from '../../components/Footer'



const Home = () => {
  return (
    <div>
      <section id='home'>
        <Header />
      </section>
      <section id='menu'>
        <Exploremenu />
      </section>
      <section id='mobile-app'>
        <AppDownload />
      </section>

      <section id='contact-us'>
        <Footer />
      </section>
    </div>
  )
}

export default Home
