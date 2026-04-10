import React from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="ml-[5%] mt-[2%] w-[90%] h-16 bg-gray-100 text-black flex items-center justify-between px-10 border rounded-lg shadow-lg opacity-150">
      <img src="/ArogyAI-logo.png" onClick={() => {navigate("/")}} className="h-15" />

      <div 
      className="flex justify-between space-x-50 text-lg font-medium">
      <Link to="/howtouse">How to use</Link>
      <Link to="/help">Help</Link>
      <Link to="/contactus">Contact us</Link>
      <Link to="/aboutus">About us</Link>
      <Link to="/termsandconditions">Terms & Conditions</Link>
      </div>
    </div>
  )
}

export default Navbar
