import React from 'react'
import { Logo } from './Logo';
import { NavLink } from 'react-router-dom';
import Wishlist from './icons/Wishlist';
import Cart from './icons/Cart';

const NavBar = () => {
  return (
    <>
      <style>
        {`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          height: 80px; 
          padding: 0px 135px; 
          background-color: #FFFFFF;
          border-bottom: 0.5px solid #B3B3B3; 
        }

      .links {
          display: flex;
          gap: 48px; 
          list-style: none;
        }

      .links a{
      font-family: 'Poppins', sans-serif;
      font-weight: 400;
      font-size: 16px;
      color: #000000;
      text-decoration: none;
      }

      .links .active {
      text-decoration: underline;
      text-underline-offset: 4px;
      }

      .icons{
      display: flex;
      align-items: center;
      gap: 24px;
      }

      `}
      </style>
      <div className="navbar">
        <div className="logo">
          <Logo />
        </div>
        <div className="links">
          
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Home
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Contact
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            About
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Sign Up
          </NavLink>
          
        </div>
        <div className="icons">
          <Wishlist />
          <Cart/>
          

        </div>
      </div>




    </>
  )
}
export default NavBar;
