import React from 'react'
import { Story } from '../../Components/About/Story';
import { Stats } from '../../Components/About/Stats';
import Footer from '../../Footer/Footer';
import Members from '../../Components/About/Members';
import { Service } from '../../Components/About/Service';

const About = () => {
  return (
    <>
      <Story/>
      <Stats/>
      <Members/>
      <Service/>
      <Footer/>
    </>
  )
}
export default About;