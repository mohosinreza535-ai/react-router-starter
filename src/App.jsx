import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "./pages/Home";
import Navbar from './Components/Navbar';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>
      <h1>Welcome to React!</h1>
    </div>
  )
}

export default App