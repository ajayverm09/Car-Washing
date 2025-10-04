import React from 'react'
import HeroSection from '../Components/HomeHero'
import FeatureSection from '../Components/HomeFeatures'
import AboutCarWash from '../Components/HomeAbout'
import HowWeWork from '../Components/HomeWork'
import OurNumbersSection from '../Components/HomeStats'
import ServicesGrid from '../Components/HomeServices'
import MainGoalSection from '../Components/HomeGoal'
import PricingSection from '../Components/HomePricing'
import LogoSlider from '../Components/HomeLogo'


const Home = () => {
  return (
    <div>
      <HeroSection/>
      <AboutCarWash/>
      <FeatureSection/>
      <HowWeWork/>
      <MainGoalSection/>
      <ServicesGrid/>
      <OurNumbersSection/>
      <PricingSection/>
      <LogoSlider/>
    </div>
  )
}

export default Home
