import React from 'react';
import NavBar from '../NavBar';
import Hero from '../../components/Home/Hero';
import Categories from '../../components/Home/Categories';
import ThisMonth from '../../components/Home/ThisMonth';
import OurProducts from '../../components/Home/OurProducts';
import AllProdBtn from '../../components/Home/AllProdBtn';
import BannerSpeaker from '../../components/Home/BannerSpeaker';
import Footer from '../../Footer/Footer';


const Home = () => {
  return (
    <>
        
        <Hero/>
        <Categories/>
        <ThisMonth/>
        <BannerSpeaker/>
        <OurProducts/>
        <AllProdBtn/>
        <Footer/>
    </>
  );
};

export default Home;
