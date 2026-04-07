import React from 'react'
import Sidebar from './Sidebar'
import MainContainer from './MainContainer'
import { Outlet } from 'react-router-dom'


const Body = () => {
  return (
    <div className="w-full h-screen flex overflow-hidden">

      {/* Sidebar (fixed, no scroll) */}
      <div className="w-56 md:w-64 h-full flex-shrink-0 bg-white shadow-xl">
        <Sidebar />
      </div>

      {/* Main content (scrollable) */}
      <div className="flex-1 h-full overflow-y-auto bg-gray-50">
        <Outlet />
      </div>

    </div>
  )
}

export default Body
