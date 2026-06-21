import React from 'react'
import Apple from '../../assets/Apple_logo.png'
import Iphone from '../../assets/iphone.png'
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <>
            <style>
                {`
.hero-section {
  display: flex;
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  padding: 0 135px;
  box-sizing: border-box;
}

.sidebar-nav {
  width: 233px;
  height: 400px; 
  border-right: 0.5px solid #B3B3B3;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding-top: 40px; 
}

.sidebar-list {
  list-style: none;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between; 
  padding-right: 16px; 
}

.sidebar-item a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  color: #000000;
  text-decoration: none;
  line-height: 1;
}

.hero-banner-container {
  flex: 1;
  padding-left: 45px;
  padding-top: 40px; 
  box-sizing: border-box;
}

.hero-slider {
  width: 100%;
  height: 344px; 
  background-color: #000000;
  color: #FFFFFF;
  position: relative;
  overflow: hidden;
}
  .hero-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    padding: 40px;
    box-sizing: border-box;
}

.hero-left {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.apple-row {
    display: flex;
    align-items: center;
    gap: 12px;
}

.apple-row img {
    width: 35px;
    height: auto;
}

.apple-row span {
    font-family: 'Poppins', sans-serif;
    font-size: 16px;
}

.hero-left h1 {
    font-size: 48px;
    line-height: 1.2;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
}

.hero-left a {
    color: white;
    text-decoration: underline;
    text-underline-offset: 5px;
    font-family: 'Poppins', sans-serif;
}
.hero-right{
    display:flex;
    justify-content:center;
    width:50%;
    align-items: center;

}
.hero-right img {
    height: 100%;
    width: auto;
}

.slider-dots {
    position: absolute;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
}

.slider-dots span {
    width: 14px;
    height: 14px;
    background: #808080;
    border-radius: 50%;
}

.active-dot {
    background: #DB4444 !important;
    border: 2px solid #FFFF;

}
        `}

            </style>
            <section className="hero-section">
                {/* Left Sidebar */}
                <aside className="sidebar-nav">
                    <ul className="sidebar-list">
                        <li className="sidebar-item"><Link path="/">Men’s Fashion <span>&gt;</span></Link></li>
                        <li className="sidebar-item"><Link path="/">Electronics <span>&gt;</span></Link></li>
                        <li className="sidebar-item"><Link path="/">Home & Lifestyle</Link></li>
                        <li className="sidebar-item"><Link path="/">Medicine</Link></li>
                        <li className="sidebar-item"><Link path="/">Sports & Outdoors</Link></li>
                        <li className="sidebar-item"><Link path="/">Baby's & Toys</Link></li>
                        <li className="sidebar-item"><Link path="/">Groceries & Pets</Link></li>
                        <li className="sidebar-item"><Link path="/">Health & Beauty</Link></li>
                    </ul>
                </aside>

                {/* Right Hero Banner */}
                <div className="hero-banner-container">
                    <div className="hero-slider">

                        <div className="hero-content">

                            <div className="hero-left">

                                <div className="apple-row">
                                    <img src={Apple} alt="apple" />
                                    <span>iPhone 14 Series</span>
                                </div>

                                <h1>
                                    Up to 10% <br />
                                    off Voucher
                                </h1>

                                <a href="#">Shop Now →</a>

                            </div>

                            <div className="hero-right">
                                <img src={Iphone} alt="iphone" />
                            </div>

                        </div>

                        <div className="slider-dots">
                            <span></span>
                            <span></span>
                            <span className="active-dot"></span>
                            <span></span>
                            <span></span>
                        </div>

                    </div>
                </div>
            </section>
            <section className='Categories'>
                    
            </section>
        </>

    );
}
export default Hero


