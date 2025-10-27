import { useState } from 'react'
import {BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import './App.css'

function App() {
  

  return (
    <BrowserRouter>
    <header>
       <Link to="/">#VANLIFE</Link>
      <nav>
       
        <Link to="/about">About</Link>
        
        </nav>
    </header>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    
      </Routes>

   </BrowserRouter>
  )
}

export default App
