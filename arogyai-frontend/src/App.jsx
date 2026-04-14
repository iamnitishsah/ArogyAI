import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TermsAndConditions from "./pages/NavbarPages/TermsConditions";
import { getStoredUser } from "@/lib/storage";
import Home from "./pages/Home";

import AboutUs from "./pages/NavbarPages/AboutUs";
import ContactUs from "./pages/NavbarPages/ContactUs";
import Help from "./pages/NavbarPages/Help";
import HowToUse from "./pages/NavbarPages/HowToUse";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";


function App() {
  const isLoggedIn = Boolean(getStoredUser());

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={isLoggedIn ? <Navigate to="/me" replace /> : <Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/me" element={isLoggedIn ? <Dashboard /> : <Navigate to="/" replace />} />
        <Route path="/termsandconditions" element={<TermsAndConditions />}></Route>
        <Route path="/aboutus" element={<AboutUs />}></Route>
        <Route path="/contactus" element={<ContactUs />}></Route>
        <Route path="/help" element={<Help />}></Route>
        <Route path="/howtouse" element={<HowToUse />}></Route>

        <Route path="/me" element={<Dashboard />} />

      </Routes>
    </Router>
  );
}

export default App;
