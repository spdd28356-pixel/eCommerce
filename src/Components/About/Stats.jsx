import React from 'react'
import ActiveSeller from '../../assets/ActiveSellers.png'
import ProductSale from '../../assets/productSale.png'
import Sales from '../../assets/Sales.png'
import ActiveConsumers from '../../assets/ActiveCustomers.png'

export const Stats = () => {
  return (
    <>
    <style>
        {`
            .container{
                display:flex;
                justify-content:center;
                width:100wh;
                height:300px;
                align-items:center;

            }
            .contents{
                display:flex;
                justify-content:space-around;
                flex-direction: row;
                gap:60px;   
            }
            .box{
                height:250px;
                width:250px;
                border: 1px solid #0000004D;
                border-radius:2px;
                display:flex;
                flex-direction:column;
                justify-content:center;
                align-items:center;
            }
            #highlight{
                background-color:#DB4444;
                color:white;
            }
            .box img{
                height:50px;
                width:50px;
                margin-bottom:10px;
            }
            .box h2{
                margin-bottom:10px;
                font-size:25px;
                font-weight:200px;
            }
            .box p{
                font-size:10px;

            }
            .box:hover{
                transform: translateY(-5px);
                box-shadow: 0 6px 12px rgba(0,0,0,0.1);
                background-color:#DB4444;
                color:white;
                transtition: all 0.5s;
            }
        `}
    </style>
    
    <div className="container">
        <div className="contents">
            <div className="box">
                <img src={ActiveSeller} alt="Sellers" />
                <h2>10.5k</h2>
                <p>Sellers Active in our site</p>
            </div>
            <div className="box" id='highlight'>
                <img src={ProductSale} alt="Sales" />
                <h2>33k</h2>
                <p>Monthly product sale</p>
            </div>
            <div className="box">
                <img src={ActiveConsumers} alt="Customers" />
                <h2>45.5k</h2>
                <p>Customer active in our site</p>
            </div>
            <div className="box">
                <img src={Sales} alt="Sales" />
                <h2>25k</h2>
                <p>Anual Gross Margin</p>
            </div>
        </div>
    </div>
    
    </>
)
}
