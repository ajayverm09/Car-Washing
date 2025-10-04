import React from 'react'
import ContactPage from '../Components/ContactHero'
import QuestionSection from '../Components/ContactQuestion'
import TestimonialSection from '../Components/ContactTestimonial'

const Contact = () => {
  return (
    <div>
      <ContactPage/>
      <TestimonialSection/>
      <QuestionSection/>
    </div>
  )
}

export default Contact
