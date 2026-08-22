import React from 'react'
import Hero from '../components/HomeCompnents/Hero'
import Categories from '../components/HomeCompnents/Categories'
import PopularFoods from '../components/HomeCompnents/ PopularFoods'
import Offer from '../components/HomeCompnents/Offer'
import Testimonials from '../components/HomeCompnents/Testimonials'

const Home = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <PopularFoods />
      <Offer />
      <Testimonials />
    </div>
  )
}

export default Home