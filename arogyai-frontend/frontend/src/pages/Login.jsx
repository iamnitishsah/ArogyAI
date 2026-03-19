import React, { useState } from "react";
import AuthController from "../components/AuthContoller";
import axios from "axios";
const Login = ({ setIsAuthenticated }) => {
  const [loginparams, setLoginParams] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (data) => {
    setLoginParams(data);
    console.log("Login Params:", data);

    try {
      const res = await axios.post("https://arogyai.onrender.com/auth/login",
        {
          email,
          password
        },
        {
          headers: {
            "Content-Type": "application/json",
          }
        }
      )
    } catch (error) {
      console.error("Login Error:", error);
    }

  };

  return (
    <div className="login-container flex flex-col items-center justify-center h-screen bg-gray-100">
      <AuthController authType="login" authparams={handleLogin} />
    </div>
  );
};

export default Login;