import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar'

const MainLayout = () => {
  return (
    <div>
        <Navbar />
        <hr />
        <Outlet />
    </div>
  )
}

export default MainLayout