import React from 'react'
import LeftImage from '../../assets/LoginSideImage.png'
import Google from '../../assets/Icon-Google.png'
import { Link } from 'react-router-dom'

const SignUp = () => {
    function validation(){
    let isValid = true;

    const Name = document.querySelector("#Name")?.value.trim() || ""
    const email = document.querySelector("#Email")?.value.trim() || ""
    const pass = document.querySelector("#Pass")?.value.trim() || ""

    const nameErr = document.getElementById("NameErr")
    const emailErr = document.getElementById("EmailErr")
    const passErr = document.getElementById("PassErr") 

    if(nameErr) nameErr.innerText = ""
    if(emailErr) emailErr.innerText = ""
    if(passErr) passErr.innerText = ""

    if(Name === ""){
        if(nameErr) nameErr.innerText = "Name is required"
        isValid = false
    }

    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if(!regex.test(email)){
        if(emailErr) emailErr.innerText = "Email is not valid";
        isValid = false;
    }

    if(pass === ""){
        if(passErr) passErr.innerText = "Password is required"
        isValid = false;
    }

    

    if(isValid){
        alert("Form submitted Successfully!!!")
    }
}
  return (
    <>
    <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&display=swap');

        .contents {
            font-family: 'Poppins', sans-serif;
            width: 100%;
            min-height: 85vh; /* Gives room for header/footer */
            display: flex;
            padding-top:20px;
            align-items: center;
            margin-top: 60px;
            margin-bottom: 60px;
        }

        .content-left {
            width: 55%;
            background-color: #CBE4E8; /* Soft background fill from Figma */
            display: flex;
            justify-content: flex-end;
            align-items: center;
            border-top-right-radius: 4px;
            border-bottom-right-radius: 4px;
        }

        .content-left img {
            width: 100%;
            max-width: 705px;
            height: auto;
            object-fit: contain;
        }

        .formArea {
            width: 45%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            padding-left: 10%; /* Creates the balanced whitespace */
        }

        .formHeader h1 {
            font-size: 36px;
            font-weight: 500;
            letter-spacing: 1px;
            color: #000000;
            margin-bottom: 12px;
        }

        .subtitle {
            font-size: 16px;
            color: #000000;
            margin-bottom: 40px;
        }

        .form {
            width: 100%;
            max-width: 370px;
        }

        .form input {
            width: 100%;
            padding: 8px 0px 12px 0px;
            font-size: 16px;
            border: none;
            border-bottom: 1px solid #A0A3BD;
            outline: none;
            color: #000000;
            margin-top: 8px;
        }

        .form input::placeholder {
            color: #7D8184;
        }

        .err {
            height: 24px; /* Reserves space so validation doesn't jump the layout */
            font-size: 12px;
            color: #DB4444;
            margin-top: 4px;
        }

        .btn-area {
            width: 100%;
            max-width: 370px;
            margin-top: 16px;
        }

        .btn1 button {
            width: 100%;
            background-color: #DB4444;
            color: #FFFFFF;
            border: none;
            padding: 16px;
            border-radius: 4px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            margin-bottom: 16px;
            transition: background 0.2s ease;
        }

        .btn1 button:hover {
            background-color: #E03333;
        }

        .btn2 button {
            width: 100%;
            background-color: transparent;
            color: #000000;
            border: 1px solid #A0A3BD;
            padding: 16px;
            border-radius: 4px;
            font-size: 16px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 16px;
            cursor: pointer;
            transition: background 0.2s ease;
        }

        .btn2 button:hover {
            background-color: #F5F5F5;
        }

        .btn2 img {
            width: 24px;
            height: 24px;
        }

        .link {
            margin-top: 32px;
            font-size: 16px;
            color: #7D8184;
        }

        .link a {
            color: #000000;
            text-decoration: none;
            font-weight: 500;
            margin-left: 16px;
            border-bottom: 1px solid #7D8184;
            padding-bottom: 4px;
        }
        .err{
            padding-left:8px;
            color: #C13333;
            font-size: 14px;
        }

        /* Responsive Fix */
        @media (max-width: 992px) {
            .content-left { display: none; }
            .formArea { width: 100%; padding-left: 5%; padding-right: 5%; align-items: center; }
            .form { max-width: 100%; }
            .btn-area { max-width: 100%; }
        }
        `}
    </style>
    
    <div className="contents">
        <div className="content-left">
            <img src={LeftImage} alt="Shopping Cart and Smart Phone Illustration" />
        </div>
        <div className="formArea">
            <div className="formHeader">
                <h1>Create an account</h1>
            </div>
            <div className="subtitle">Enter your details below</div>
            
            <div className="form">
                <input type="text" id='Name' placeholder='Name' />
                <div className="err" id='NameErr'></div>
                
                <input type="email" id='Email' placeholder='Email or Phone Number' />
                <div className="err" id='EmailErr'></div>
                
                <input type="password" id='Pass' placeholder='Password' />
                <div className="err" id='PassErr'></div>
            </div>

            <div className="btn-area">
                <div className="btn1">
                    <button type='submit' onClick={validation}>Create Account</button>
                </div>
                <div className="btn2">
                    <button type='button' onClick={validation}><img src={Google} alt="" /> Sign up with Google</button>
                </div>
            </div>

            <div className="link">
                <p>Already have account? <Link to="/login">Log in</Link></p>
            </div>
        </div>
    </div>
    </>
  )
}

export default SignUp