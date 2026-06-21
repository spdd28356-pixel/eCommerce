import React from 'react'
import ContactLeft from '../../Components/Contact/ContactLeft'
import Footer from '../../Footer/Footer'
import { ContactRight } from '../../Components/Contact/ContactRight'

const Contact = () => {
  return (
    <>
    <style>
      {`
      .page{
        display: flex;
        padding:30px;
        margin-top:100px;
        margin-bottom:70px;
        gap: 20px;
        padding-left:100px;
        padding-right:100px;
      }
        
      `}
    </style>
    <div className="page">

    <ContactLeft/>
    <ContactRight/>

    </div>
        <Footer/>
      
    </>
  )
}
export default Contact