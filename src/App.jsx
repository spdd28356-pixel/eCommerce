import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NavBar from './Navbar/NavBar'
import Home from './Navbar/Links/Home'
import Contact from './Navbar/Links/Contact'
import About from './Navbar/Links/About'
import Sign_Up from './Navbar/Links/Sign_Up'
import ProductDetails from './Components/Home/ProductDetails'
import AllProducts from './Components/Home/AllProducts'
import Login from './Components/SignUp/Login'

const App = () => {
  return (
   <>
   <Routes>
        <Route path="/" element={<> <NavBar/> <Home/></>}></Route>
        <Route path="/contact" element={<> <NavBar/> <Contact/></>}></Route>
        <Route path="/about" element={<><NavBar/> <About/> </>}></Route>
        <Route path="/signup" element={<> <NavBar/> <Sign_Up/></>}></Route>
        <Route path='/login' element={<><NavBar/> <Login/></>}></Route>
        <Route path="/product/:id" element={<><NavBar/><ProductDetails/></>}></Route>
        <Route path="/allproducts" element={<><NavBar/><AllProducts/></>}> </Route>
    </Routes>

   </>
      

   
  )
}
export default App 
