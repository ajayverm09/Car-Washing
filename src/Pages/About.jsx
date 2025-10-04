import React from 'react'
import AboutHero from '../Components/AboutHero'
import AboutIssue from '../Components/AboutIssue'
import CarGleamingSection from '../Components/AboutGleaming'
import AchievementsSection from '../Components/AboutAchievements'
import TestimonialSlider from '../Components/AboutTestimonial'
import TeamExpertsSection from '../Components/AboutTeam'

const About = () => {
  return (
    <div>
        <AboutHero/>
        <AboutIssue/>
        <CarGleamingSection/>
        <AchievementsSection/>
        <TestimonialSlider/>
        <TeamExpertsSection/>
    </div>
  )
}

export default About
