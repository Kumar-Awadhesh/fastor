import { useState } from 'react'
import { Routes,Route} from "react-router-dom"
import SignUp from './components/signup_page'
import VerifyOpt from './components/otp_verify'
import './App.css'



function App() {


  return (
    <>
      <Routes>
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/otp_verify" element={<VerifyOpt/>} />
      </Routes>
    </>
  )
}

export default App
