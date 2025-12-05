import React from 'react'
// import HeroBg from "../assets/Images/hero-bg1-unsplash.jpg"
// import HeroSlider from './HeroSlider'

const HeroSection = () => {
  return ( 

    <div className="h-screen w-full bg-cover bg-center pt-20 text-center flex flex-col justify-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${""}`}}>
        {/* <HeroSlider /> */}
        <h1 data-aos="zoom-in" data-aos-duration="1000"  className="text-amber-50 text-6xl font-extrabold drop-shadow-md ">Welcome to Alixpress</h1>
        <p data-aos="zoom-in" data-aos-duration="3000"  className="text-amber-100 text-lg md:text-2xl mt-6 max-w-2xl mx-auto leading-relaxed">Shop millions of products from trusted sellers worldwide.</p>
        <button className="mt-10 px-8 py-3 bg-amber-500 text-white font-bold rounded-xl shadow-xl hover:bg-amber-600 w-[20%] mx-auto"> Start Shopping </button>
    </div>
  )
}

export default HeroSection