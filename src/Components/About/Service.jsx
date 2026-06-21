import React from 'react'
import Delivery from '../../assets/Fast Delivery.png'
import Support from '../../assets/Customer Service.png'
import Safety from '../../assets/Money Safety.png'

export const Service = () => {
  return (
    <>
        <style>
            {`
                .container{
                    top:0px;
                    display:flex;
                    height:400px;
                    width:100%;
                    align-items:center;
                    justify-content: center;
                }
                .contents{
                    display:flex;
                    gap:70px;
                    
                }
                .services{
                    height:200px;
                    width:250px;
                    display:flex;
                    flex-direction:column;
                    justify-content:center;
                    gap:20px;

                }
                .icon{
                    padding:20px;
                    display:flex;
                    align-items:center;
                    justify-content:center;

                }
                .icon img{
                    height:80px;
                    width:80px;
                
                }

            `}
        </style>
        <div className="container">
            <div className="contents">
                <div className="services">
                    <div className="icon">
                        <img src={Delivery} alt="Fast Delivery" />
                    </div>
                    <div className="desc">
                        <h3>FREE AND FAST DELIVERY</h3>
                        <p>Free delivery for all orders upto $140</p>
                    </div>
                </div>
                <div className="services">
                    <div className="icon">
                        <img src={Delivery} alt="Fast Delivery" />
                    </div>
                    <div className="desc">
                        <h3>FREE AND FAST DELIVERY</h3>
                        <p>Free delivery for all orders upto $140</p>
                    </div>
                </div>
                <div className="services">
                    <div className="icon">
                        <img src={Delivery} alt="Fast Delivery" />
                    </div>
                    <div className="desc">
                        <h3>FREE AND FAST DELIVERY</h3>
                        <p>Free delivery for all orders upto $140</p>
                    </div>
                </div>
            </div>
        </div>
    </>
)
}
