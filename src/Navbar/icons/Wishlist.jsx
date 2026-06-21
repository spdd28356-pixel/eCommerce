import React from 'react'
import WishlistIcon from '../../assets/Wishlist.svg'

const Wishlist = () => {
  return (
    <>
    <style>
        {`
        img{
                background: none;
                border: none;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
        }
        
        `}
    </style>
    
    <img src={WishlistIcon} alt="Wishlist" />

    
    </>
  )
}
export default Wishlist