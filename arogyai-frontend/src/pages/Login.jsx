import React, { useState } from "react";
import AuthController from "../components/AuthContoller";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setStoredSession, setStoredUser } from "@/lib/storage";
const Login = ({ setIsAuthenticated }) => {
  const [loginparams, setLoginParams] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleLogin = async (data) => {
    setLoginParams(data);
    console.log("Login Params:", data);

    try {
      const res = await axios.post("https://arogyai.onrender.com/auth/login",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          }
        }
      )

      const user = res.data?.response?.user ?? { email: data.email }
      setStoredUser(user)
      setStoredSession({
        user_id: res.data?.response?.user_id,
        access: res.data?.response?.access,
        refresh: res.data?.response?.refresh,
      })

      navigate("/me");
      setIsAuthenticated?.(true);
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