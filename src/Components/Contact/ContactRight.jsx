import React from 'react'

export const ContactRight = () => {
function validation(){
    let isValid = true;

    const Name = document.querySelector("#Name")?.value.trim() || ""
    const email = document.querySelector("#Email")?.value.trim() || ""
    const phone = document.querySelector("#Phone")?.value.trim() || ""
    const message = document.querySelector("#message")?.value.trim() || ""

    const nameErr = document.getElementById("NameError")
    const emailErr = document.getElementById("EmailError")
    const phoneErr = document.getElementById("PhoneError")
    const messageErr = document.getElementById("messageErr")

    if(nameErr) nameErr.innerText = ""
    if(emailErr) emailErr.innerText = ""
    if(phoneErr) phoneErr.innerText = ""
    if(messageErr) messageErr.innerText = "" 

    if(Name === ""){
        if(nameErr) nameErr.innerText = "Name is required"
        isValid = false
    }

    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if(!regex.test(email)){
        if(emailErr) emailErr.innerText = "Email is not valid";
        isValid = false;
    }

    if(phone === ""){
        if(phoneErr) phoneErr.innerText = "Phone is required"
        isValid = false;
    }
    if(message === ""){
        if(messageErr) messageErr.innerText = "Message-box cannot be empty!"
        isValid= false;
    }

    if(isValid){
        alert("Form submitted Successfully!!!")
    }
}
  return (
    <>
    <style>
        {`
        .input-box{
            display:flex;
            flex-direction:column;
            background-color: #ffffff;
            font-family:'Poppins', sans-serif;
            box-shadow: 0px 1px 13px 0px rgba(0, 0, 0, 0.05);
            height: 400px;
            width:100%;
        }
        .user-info{
            display:flex;
            gap: 20px;
            width:100%;
            justify-content: space-between; 
            padding: 20px;  
        }
        input{
            background-color: #F5F5F5;
            width: 300px;
            border: none; 
            padding: 13px 16px; 
            color: #000000;
            font-family: 'Poppins', sans-serif;
            font-size: 16px;
        }
        input::placeholder, 
            textarea::placeholder {
            color: #7D7D7D; 
            opacity: 1; 
        }
        .message-box{
            padding:20px;   
        }
        .textarea {
            width: 100%;
            height: 207px;
            background-color: #F5F5F5;
            border-radius: 4px;
            border: none;
            padding: 13px 16px;
            color: #000000;
            font-family: 'Poppins', sans-serif;
            font-size: 16px;
            box-sizing: border-box;
            text-align: left;
            vertical-align: top;

        }
        .textarea::placeholder {
            text-align: left;
            display: block;
        }
        .btn{
            height:40px;
            width:100%;
            display:flex;
            justify-content: flex-end;
            padding-right:20px;
            padding-left: 20px;


        }
        .btn button{
            background-color:#DB4444;
            border:none;
            width: 170px;
            color: white;
        }
        .btn button:hover{
            background-color: #C13333;
        }
        .error{
            padding-left:8px;
            color: #C13333;
            font-size: 14px;
        }
            

        `}
    </style>
    <div className="input-box">
        <div className="user-info">
            <div className="name">
                <input type="Text" id='Name'  placeholder='Your Name '/>
                <div id="NameError" className='error'></div>
            </div>
            
            <div className="Email">
                <input type="email" id='Email' placeholder='Your Email'/>
                <div id="EmailError" className='error'></div>
            </div>
            <div className="Phone">
            <input type="phone" id='Phone' placeholder='Your Phone' />
                <div id="PhoneError" className='error'></div>
            </div>

        </div>
        <div className="message-box">
            <textarea className='textarea' id='message' placeholder='Your Message' />
            <div id="messageErr" className='error'></div>
        </div>
        <div className="btn">
            <button type='Submit' onClick={validation}>Send Message</button>
        </div>
    </div>
    
    </>
)
}
