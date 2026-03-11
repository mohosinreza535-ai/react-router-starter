import React from 'react'
import { Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route path="/home" element={<Home />} />
          </Route>
        </Routes>
    </div>
  )
}

export default App