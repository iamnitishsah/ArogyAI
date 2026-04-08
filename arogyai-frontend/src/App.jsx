import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { getStoredUser } from "@/lib/storage";

function App() {
  const isLoggedIn = Boolean(getStoredUser());

  return (
    <Router>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/me" replace /> : <Navigate to="/login" />} />
        <Route path="/login" element={isLoggedIn ? <Navigate to="/me" replace /> : <Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/me" element={isLoggedIn ? <Dashboard /> : <Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
