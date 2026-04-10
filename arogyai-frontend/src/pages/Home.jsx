import React from "react";
import Navbar from "../components/Navbar";
import HighlightCards from "../components/HighlightCards";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

const Home  = () => {
  return (
      <div>
        <Navbar />
        <HeroSection />
        <HighlightCards />
        <Footer />

      </div>
  );
};

export default Home;