import React, { useState } from "react";
import AuthController from "../components/AuthContoller";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [signUpparams, setsignUpparams] = useState({
    name: "",
    age: 0,
    gender: "",
    phone: "",
    //dateOfBirth: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignup = async (data) => {
    setsignUpparams({
      data
    });
    console.log("Signup Params:", data);

    try{
      const response = await axios.post("https://arogyai.onrender.com/auth/register", 
      data,
      {
        headers: {
          "Content-Type": "application/json",
        }
      }

      );
      console.log("Signup Response:", response.data);

      navigate("/me");
    } catch(error){
      console.error("Signup Error:", error);
    }

  };

  return (
    <div className="login-container flex flex-col items-center justify-center h-screen bg-gray-100">
      <AuthController authType="signup" authparams={handleSignup} />
    </div>
  );
};

export default SignUp;