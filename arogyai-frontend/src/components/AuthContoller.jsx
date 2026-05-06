import React, { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DOB } from "./DOB";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { useNavigate } from "react-router-dom";

const AuthController = ({ authType, authparams }) => {
  const [isLogin, setIsLogin] = useState(authType === "login");
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [gender, setGender] = useState("male");
  //const [dateOfBirth, setDateOfBirth] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordMismatch, setIsPasswordMismatch] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    authparams({ email, password });
  };
  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setIsPasswordMismatch(true);
      return;
    }
    console.log("Sign check", { name, age, gender, phone, email, password });

    authparams({
      name,
      age: Number(age),
      gender,
      phone,
      //dateOfBirth: dateOfBirth,
      email: email,
      password: password,
    });

    navigate("/me");
  };
  return (
    <div className="h-full w-full flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transition-all duration-300">
        {isLogin && (
          <form onSubmit={handleLogin}>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Welcome Back 👋
              </h2>
              <Input
                placeholder="abc@gmail.com"
                type="email"
                className="h-11"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />

              <Input
                placeholder="Password"
                type="password"
                className="h-11"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />

              <button className="w-full bg-teal-500 hover:bg-teal-800 text-white py-2.5 rounded-lg font-semibold transition duration-300 shadow-md">
                Login
              </button>
              <div className="my-2 flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500">New Here</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <Link
                to="/signup"
                className="w-full text-indigo-600 font-medium hover:underline transition block text-center"
              >
                Create an Account
              </Link>
            </div>
          </form>
        )}
        {!isLogin && (
          <form onSubmit={handleSignup}>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Create Account 🚀
              </h2>
              <Input
                placeholder="Full Name"
                type="text"
                className="h-11"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
              {/* <div>
                <DOB dateofbirthparam={setDateOfBirth} />
              </div> */}

              <div className="space-y-2">
                <Label>Age</Label>
                <Input
                  placeholder="Age"
                  type="number"
                  className="h-11"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                />
              </div>

              <div className="space-y-3">
                <Label>Gender</Label>

                <RadioGroup
                  defaultValue="male"
                  className="flex gap-4"
                  onValueChange={(value) => {
                    setGender(value);
                  }}
                >
                  <div className="border border-black rounded-2xl p-2 bg-gray-100">
                    <div className="flex items-center space-x-2 rounded-2xl opacity-150">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                  </div>
                  <div className="border border-black rounded-2xl p-2 bg-gray-100">
                    <div className="flex items-center space-x-2 opacity-150">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                  </div>

                  <div className="border border-black rounded-2xl p-2 bg-gray-100">
                    <div className="flex items-center space-x-2 opacity-150">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Other</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-3 border border-gray-300 rounded-lg p-2">
                <PhoneInput
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={setPhone}
                />
              </div>

              <Input
                placeholder="Email"
                type="email"
                className="h-11"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
              <Input
                placeholder="Password"
                type="password"
                className="h-11"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setIsPasswordMismatch(false);
                }}
              />
              <Input
                placeholder="Confirm Password"
                type="password"
                className="h-11"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setIsPasswordMismatch(false);
                }}
              />
              {isPasswordMismatch && (
                <Alert variant="destructive" className="max-w-md">
                  <AlertCircleIcon className="h-4 w-4" />
                  <AlertTitle>Wrong Password</AlertTitle>
                  <AlertDescription>
                    Your password does not match the confirm password. Please
                    try again.
                  </AlertDescription>
                </Alert>
              )}

              <button
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-800 text-white py-2.5 rounded-lg font-semibold transition duration-300 shadow-md"
              >
                Sign Up
              </button>
              <div className="my-2 flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500">
                  Already have an account
                </span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>
              <Link
                to="/login"
                className="w-full text-indigo-600 font-medium hover:underline transition flex justify-center text-center"
              >
                Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthController;
