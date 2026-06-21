import React from 'react'
import Mem1 from '../../assets/member1.png'
import Mem2 from '../../assets/member2.png'
import Mem3 from '../../assets/member3.png'

// 1. IMPORT THE ICONS HERE
import { SiX, SiInstagram } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

const Members = () => {
  return (
    <>
        <style>
                {`
                .members-container {
                    font-family: 'Poppins', sans-serif;
                    width: min(100%, 1170px);
                    padding-top: 80px;
                    padding-left:20px;
                    padding-right:20x;
                    padding-bottom:0px;
                    margin: 0 auto;
                    box-sizing: border-box;
                }
                .members-contents {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 30px;
                    justify-content: center;
                }
                .member-box {
                    display: flex;
                    flex-direction: column;
                    flex: 1 1 300px;
                    max-width: 300px;
                    box-sizing: border-box;
                }
                .member-img-wrapper {
                    background: #F5F5F5;
                    border-radius: 4px;
                    height: 430px;
                    display: flex;
                    justify-content: center;
                    align-items: flex-end;
                    overflow: hidden;
                }
                .member-img-wrapper img {
                    width: auto;
                    height: 95%;
                    object-fit: contain;
                }
                .member-desc {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin-top: 24px;
                }   
                .member-name h2 {
                    font-size: 25px;
                    font-weight: 500;
                    letter-spacing: 0.04em;
                    margin: 0;
                    color: #000000;
                }
                .post p {
                    font-size: 13px;
                    color: #000000;
                    opacity: 0.7;
                    margin: 0;
                }
                /* 2. STYLE THE SOCIAL ICONS */
                .socials {
                    display: flex;
                    gap: 16px;
                    margin-top: 8px;
                }
                .social-icon {
                    color: #000000;
                    font-size: 20px; /* Adjusts icon size */
                    transition: opacity 0.2s ease;
                    cursor: pointer;
                }
                .social-icon:hover {
                    opacity: 0.6;
                }
                `}
        </style>
        <div className="members-container">
            <div className="members-contents">
                {/* Card 1 */}
                <div className="member-box">
                    <div className="member-img-wrapper">
                        <img src={Mem1} alt="Tom Cruise" />
                    </div>
                    <div className="member-desc">
                        <div className="member-name">
                            <h2>Tom Cruise</h2>
                        </div>
                        <div className="post">
                            <p>Founder & Chairman</p>
                        </div>
                        {/* 3. PLACE ICONS IN THE SOCIALS DIV */}
                        <div className="socials">
                            <a href="#" className="social-icon"><SiX /></a>
                            <a href="#" className="social-icon"><SiInstagram /></a>
                            <a href="#" className="social-icon"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="member-box">
                    <div className="member-img-wrapper">
                        <img src={Mem2} alt="Emma Watson" />
                    </div>
                    <div className="member-desc">
                        <div className="member-name">
                            <h2>Emma Watson</h2>
                        </div>
                        <div className="post">
                            <p>Managing Director</p>
                        </div>
                        <div className="socials">
                            <a href="#" className="social-icon"><SiX /></a>
                            <a href="#" className="social-icon"><SiInstagram /></a>
                            <a href="#" className="social-icon"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="member-box">
                    <div className="member-img-wrapper">
                        <img src={Mem3} alt="Will Smith" />
                    </div>
                    <div className="member-desc">
                        <div className="member-name">
                            <h2>Will Smith</h2>
                        </div>
                        <div className="post">
                            <p>Product Designer</p>
                        </div>
                        <div className="socials">
                            <a href="#" className="social-icon"><SiX /></a>
                            <a href="#" className="social-icon"><SiInstagram /></a>
                            <a href="#" className="social-icon"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
)
};
export default Members;