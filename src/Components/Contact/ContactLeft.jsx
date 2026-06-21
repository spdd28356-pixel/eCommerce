import React from 'react'
import Phone from '../../assets/phone.png'
import Mail from '../../assets/mail.png'

const ContactLeft = () => {
  return (
    <>
    <style>
        {`
        .info{
            display:flex;
            flex-direction:column;
            background-color: #ffffff;
            font-family:'Poppins', sans-serif;
            box-shadow: 0px 1px 13px 0px rgba(0, 0, 0, 0.05);
            height: 400px;
            width:100%;

        }
        .info-up{
            margin:10px;
            height:50%;

        }
        .info-down{
            margin:10px;
            height:50%;
        }
        .header{
            margin-top: 20px;
            margin-bottom:20px;
            font-weight:200;
            font-size:15px;
            
        }
            .header h3{
            display:flex;
            align-items: center;

            }
        .desc{
            font-size:15px;
        }
        .divider{
            display:flex;
            justify-self: center;
            width:90%;
          border-bottom: 1px solid #B3B3B3; 
          margin: 0 auto;


        }

        `}

    </style>
    <div className="info">

        <div className="info-up">
            <div className="header">
                <h3><span><img src={Phone} alt="Call" style={{marginRight:"10px"}}/></span> Call To Us</h3>
            </div>
            <div className="desc">
                <p>We are available 24/7 7 days a week. <br /><br/> Phone: +977 9800000000</p>
            </div>
        </div>
        <div className="divider"></div>
        <div className="info-down">
            <div className="header">
                <h3><span><img src={Mail} alt="Mail" style={{marginRight:"10px"}} /></span> Write To Us</h3>
            </div>
            <div className="desc">
                <p>Fill up the form and we will contact  you in within 24 hours.
                    <br />
                    <br />
                    Emails: customer@exclusives.com
                    <br /><br />
                    Emails: support@exclusives.com
                </p>

            </div>
        </div>
    </div>
    </>
  )
}
export default ContactLeft;