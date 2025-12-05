import React from 'react'
import HeroSection from './HomeSection'
import Deals from './Deals'
import Gadgets from './Gadgets'
import Jewelries from './Jewelries'
import Clothes from './Clothes'
import ProductPage from './ProductPage'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <Deals/>
      <Gadgets/>
      <Jewelries/>
      <Clothes/>
      {/* <ProductPage/> */}
    </div>
  )
}

export default Home
