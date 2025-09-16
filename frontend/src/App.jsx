import { useState } from 'react'
import {Route, BrowserRouter as Router,Routes} from "react-router-dom"
import './App.css'
import LandingPage from "./utils/LandingPage";
import Authentication from './pages/authentication';
import AuthProvider from './contexts/AuthContext';
import VideoMeet from './pages/VideoMeet';
import Home from './pages/Home';

function App() {

  return (
    <>
    <Router>
      <AuthProvider>
      <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/auth' element={<Authentication />} />
      <Route path="/home" element={<Home/>}/>
      <Route path='/:url' element={<VideoMeet/>}/>   /* called slugs*/ 
      </Routes>
      </AuthProvider>
    </Router>
    </>
  )
}

export default App
