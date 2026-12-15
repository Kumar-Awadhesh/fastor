import { useState } from 'react'
import { Routes,Route} from "react-router-dom"
import SignUp from './components/signup_page'
import VerifyOpt from './components/otp_verify'
import Foods from './components/product'
import AddToCart from './components/add_to_cart'
import './App.css'



function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<SignUp/>} />
        <Route path="/otp_verify" element={<VerifyOpt/>} />
        <Route path="/foods" element={<Foods/>} />
        <Route path="add_to_cart" element={<AddToCart/>} />
      </Routes>
    </>
  )
}

export default App
