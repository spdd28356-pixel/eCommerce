import React from 'react'
import CartIcon from '../../assets/Cart.svg'

const Cart = () => {
  const colorChange = (event) => {
    const target = event.currentTarget;
    if (target) {
      target.style.fill = 'red';
    }
  };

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

    <img src={CartIcon} onClick={colorChange} alt="Cart" />

    </>
  )
}

export default Cart;
