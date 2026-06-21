import React from 'react'
import Speaker from '../../assets/Speaker.png'

const BannerSpeaker = () => {
  return (
    <>
    <style>
        {`
        .banner-container {
          max-width: 1440px;
          margin: 60px auto;
          padding: 0 135px;
          box-sizing: border-box;
        }

        .banner {
          display: flex;
          height: 500px;
          background: #000;
          padding: 40px 30px;
          border-radius: 12px;
          gap: 30px;    
          align-items: center;
        }

        .left {
          height:100%;  
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .titile p {
          color: #32ff00;
          font-size: 18px;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          margin: 0;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .header h1 {
          font-size: 48px;
          line-height: 1.3;
          font-weight: 700;
          font-family: 'Inter', sans-serif;
          margin: 0;
          color: #fff;
        }

        .bottom-section {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .circle-section {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #e8e8e8;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 10px;
          box-sizing: border-box;
        }

        .circle p {
          font-size: 13px;
          font-weight: 500;
          color: #333;
          margin: 0;
          font-family: 'Poppins', sans-serif;
        }

        .btn {
          margin-top: 0;
        }

        .btn button {
          background: #32ff00;
          color: #000;
          border: none;
          padding: 0px 32px;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .btn button:hover { 
          background: #28d700;
        }

        .right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .img-section {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .img-section::before {
          content: '';
          position: absolute;
          width: auto;
          height: 400px;
          background: rgba(50, 255, 0, 0.1);
          border-radius: 50%;
          filter: blur(50px);
          z-index: 0;
        }

        .img-section img {
          width: 100%;
          max-width: auto;
          height: 300px;
          position: relative;
          z-index: 1;
        }

        `}
    </style>
    <div className="banner-container">
        <div className="banner">
            <div className="left">
            <div className="titile">
                <p>Category</p>
            </div>
            <div className="header">
                <h1>Enhance Your <br /> Music Experience</h1>
            </div>
            <div className='bottom-section'>
              <div className='circle-section'>
                  <div className="circle">
                      <p>Free Shipping</p>
                  </div>
                  <div className="circle">
                      <p>1yr Warrenty</p>
                  </div>
                  <div className="circle">
                      <p>Official Store</p>
                  </div>
                  <div className="circle">
                      <p>30-day Return</p>
                  </div>
              </div>
              <div className="btn">
                  <button>
                      Buy Now
                  </button>
              </div>
            </div>
        </div>
        <div className="right">
            <div className="img-section">
                <img src={Speaker} alt="Speaker" />
            </div>
        </div>

        </div>
        

    </div>
    
    </>
  )
}
export default BannerSpeaker