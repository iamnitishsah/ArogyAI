import React, { use } from "react";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {

  const navigate = useNavigate();

  const handleClickOnLogo = () => {
    navigate("/");
  }
  return (
    <footer className="bg-gray-800 border-t">
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10 items-start">

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/ArogyAI-logo.png" alt="ArogyAI Logo" className="w-8 h-8" onClick={handleClickOnLogo}/>
              <span className="font-semibold text-lg text-gray-300">ArogyAI</span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              Transforming healthcare through AI-powered insights and early disease prediction.
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-gray-300">Quick Links</h3>
            <div className="flex flex-col space-y-2 text-sm text-gray-400">
              <Link to="/howtouse" className="hover:text-black transition">
                How to Use
              </Link>
              <Link to="/help" className="hover:text-black transition">
                Help
              </Link>
              <Link to="/contactus" className="hover:text-black transition">
                Contact Us
              </Link>
              <Link to="/aboutus" className="hover:text-black transition">
                About Us
              </Link>
              <Link to="/termsandconditions" className="hover:text-black transition">
                Terms & Conditions
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-gray-300">Important</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              ArogyAI provides informational insights only and does not replace
              professional medical advice.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t text-center text-sm text-gray-400">
          © {new Date().getFullYear()} ArogyAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;