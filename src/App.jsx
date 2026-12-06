
import { useState } from "react";
import "./App.css";
import SignUp from "./components/CreateAccount";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import VerifyOTP from "./components/VerifyOTP";
import ResetPassword from "./components/ResetPassword";
import { Routes, Route, Link, NavLink, BrowserRouter, Navigate } from 'react-router'
import CandidateInterview from "./components/CandidateInterview";
import CandidateHeader from "./components/CandidateHeader";
import AccountReady from "./components/AccountReady";
import Interviews from "./components/Interviews";
import AboutYou from "./components/AboutYou";

function App() {

  return (
    <>
     <BrowserRouter>
      {/* <nav>
          <NavLink to="/login">Login</NavLink>{" | "}
          <NavLink to="/signup">Sign Up</NavLink>{" | "}
      </nav> */}
      <Routes>
          <Route path="/login" element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/verify-otp' element={<VerifyOTP />} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='*' element={<Navigate to ="/forgot-password" replace />} />
          <Route path='/candidate-interview' element={<CandidateInterview />} />
          <Route path='/candidate-header' element={<CandidateHeader />} />
          <Route path='/account-ready' element={<AccountReady />} />
          <Route path='/interviews' element={<Interviews />} />
          <Route path='/about-you' element={<AboutYou />} />

          
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
