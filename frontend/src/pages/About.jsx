import React from 'react'
import AboutHero from '../components/Aboutcomponents/AboutHero'
import OurStory from '../components/Aboutcomponents/OurStory'
import WhyChooseUs from '../components/Aboutcomponents/WhyChooseUs'
import CTA from '../components/Aboutcomponents/CTA'

const About = () => {
  return (
    <div>
        <AboutHero />
        <OurStory />
        <WhyChooseUs />
        <CTA />
    </div>
  )
}

export default About