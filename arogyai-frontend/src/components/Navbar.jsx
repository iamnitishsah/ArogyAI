import React from 'react'

const Navbar = () => {
  return (
    <div className="ml-[5%] mt-[2%] w-[90%] h-16 bg-gray-100 text-black flex items-center justify-between px-10 border rounded-lg shadow-lg opacity-150">
      <img src="/ArogyAI-logo.png" className="h-15" />

      <div 
      className="flex justify-between space-x-50 text-lg font-medium">
      <p>How to use</p>
      <p>Contact us</p>
      <p>Help</p>
      <p>About us</p>
      </div>
    </div>
  )
}

export default Navbar
