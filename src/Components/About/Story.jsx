import React from 'react'
import Image from '../../assets/Side Image.png'

export const Story = () => {
  return (
    <>
        <style>
            {`
                .container{
                    height:600px;
                    width:100%;
                    margin-bottom:100px;
                    font-family:'Poppins', sans-serif;
                    padding-top: 100px;
                    display:flex;

                    
                }
                .container-left{
                    height:500px;
                    width:50%;
                    align-items:center;
                    display:flex;
                    flex-direction:column;
                }
                .contents{
                    margin: 80px;
                    display: flex;
                    flex-direction: column; 
                    align-items: flex-start;

                }
                .header{
                    display: flex;  
                    width:100%;
                    justify-content: flex-start; 
                    align-items: flex-start;
                    font-size: 1.5rem;
                    font-weight: 100;
                    margin-bottom:50px; 
                }
                
                .container-right{
                    height:500px;
                }

                .container-right img{
                    height:500px;
                    width: auto;

                }
            `}
        </style>
    
        <div className="container" style={{marginTop:"100px"}}>
            <div className="container-left">
                <div className="contents" style={{display:"flex", flexDirection:"column"}}>
                <div className="header">
                    <h1>Our Story</h1>
                </div>
                <div className="Story">
                    <p>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
                        <br /> <br />
                    <p>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
                </div>
                </div>

            </div>
            <div className="container-right">
                <img src={Image} alt="Photo" />
            </div>
        </div>
    </>
  )
}
