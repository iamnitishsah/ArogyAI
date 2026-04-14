import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Activity, Brain, LineChart, ShieldCheck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Nav } from "react-day-picker";

export default function AboutUs() {

  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/signup");
  }

  const handleGetStartedClick = () => {
    navigate("/signup");
  }
  return (
    <>
    <Navbar />
    <div className="bg-white text-gray-900 overflow-hidden">

      <section className="relative max-w-6xl mx-auto px-6 py-20 text-center">

        <div className="absolute inset-0 -z-10 flex justify-center">
          <div className="w-125 h-125 bg-linear-to-r from-blue-200 via-purple-200 to-pink-200 blur-3xl opacity-40 rounded-full" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold leading-tight"
        >
          <span className="bg-linear-to-r from-teal-600 to-teal-400 text-transparent bg-clip-text">
            Prediction-First Healthcare
          </span>
          
        </motion.h1>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
          ArogyAI transforms healthcare from reactive treatment to proactive
          prevention using intelligent data and AI-driven insights.
        </p>

        <Button className="mt-8 rounded-2xl px-8 py-5 text-base shadow-md bg-blue-500 hover:bg-blue-800 text-white transition-colors duration-300 transform hover:scale-105"
        onClick={handleExploreClick}
        >
          Explore Platform
        </Button>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {["77M+ Diabetics", "30% Deaths from CVD", "10–20 Years Disease Growth"].map((item, i) => (
          <div key={i} className="bg-gray-50 rounded-2xl p-6 text-center shadow-sm">
            <p className="text-xl font-semibold">{item}</p>
          </div>
        ))}
      </section>

      <section className="py-20 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">The Problem</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Healthcare today operates on snapshot-based diagnosis, where diseases
            are detected too late. Medical data is fragmented, and early warning
            signs are often missed, leading to delayed treatment and higher
            costs.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Vision</h2>
          <p className="text-gray-600 text-lg">
            To build a future where every individual has continuous, intelligent
            health monitoring and diseases are predicted years before they
            appear.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-12">
            What ArogyAI Does
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Activity className="text-blue-600" />,
                title: "Unified Health Timeline",
                desc: "All your medical reports organized into one structured record.",
              },
              {
                icon: <Brain className="text-purple-600" />,
                title: "Personal Baseline Intelligence",
                desc: "Understands your unique health patterns instead of generic ranges.",
              },
              {
                icon: <LineChart className="text-pink-600" />,
                title: "AI Disease Prediction",
                desc: "Predicts risks of major diseases years in advance.",
              },
            ].map((item, i) => (
              <motion.div whileHover={{ y: -5 }} key={i}>
                <Card className="rounded-2xl shadow-md border-0 bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">How It Works</h2>
          <p className="text-gray-600 text-lg">
            ArogyAI uses machine learning, time-series analysis, and
            multi-factor correlation to detect early signals and predict
            long-term risks.
          </p>
        </div>
      </section>

      <section className="py-20 bg-linear-to-r from-blue-50 via-purple-50 to-pink-50 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <Sparkles className="mx-auto mb-4 text-purple-600" />
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700 text-lg">
            To enable early intervention and prevent chronic diseases before
            they become life-threatening.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-10 text-center">
            Our Commitment
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck />, text: "Secure data storage" },
              { icon: <Brain />, text: "Transparent AI usage" },
              { icon: <Sparkles />, text: "Ethical practices" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 text-center shadow-sm">
                <div className="mb-3 flex justify-center text-blue-600">
                  {item.icon}
                </div>
                <p className="text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-4">
            The Future of Healthcare Starts Here
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            ArogyAI is building a world where diseases are predicted,
            prevented, and controlled before they impact lives.
          </p>

          <Button className="mt-8 rounded-2xl px-8 py-5 text-base shadow-md bg-teal-500 hover:bg-teal-800 text-white transition-colors duration-300 transform hover:scale-105" 
          onClick={handleGetStartedClick}
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
    </>
  );
}
