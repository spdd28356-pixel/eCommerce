import React from 'react'
import { Link } from 'react-router-dom'

const AllProdBtn = () => {
  return (
    <>
    <style>
        {`
        .btn{
        margin-bottom:30px;
        display:flex;
        align-items:center;
        justify-content:center;
        }
            
        button{
        padding-left:30px;
        padding-right:30px;
        height:40px;
        width:max-content;
        background-color:#DB4444;
        border:none;
        }
        button:hover{
        background-color:whiteSmoke;
            transition: all 0.5s;
        }
            button:hover a{
            color:black;
            }

        button a{
        text-decoration:none;
        color:white;
        }
        `}
    </style>
            <div className="btn">
            <button>
            <Link to="/allproducts">View All Products</Link>
            
        </button>
            </div>
        
    </>
  )
};
export default AllProdBtn
