import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; 

export default function HeroLeft() {

  const navigate = useNavigate();

  const handleGetStartedClick = () => {
    navigate("/signup");
  }

  return (
    <div className="flex items-center min-h-[80vh] px-8 md:px-16 lg:px-24">
      <div className="max-w-xl space-y-6">
        {/* HEADING */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900"
        >
          <span className="bg-linear-to-r from-teal-800 to-teal-500 bg-clip-text text-transparent">
            Predict Diseases
          </span>{" "}
          Before They Exist
        </motion.h1>

        {/* SUBHEADING */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 ml-15 text-lg text-gray-600 leading-relaxed max-w-md"
        >
          ArogyAI analyzes your health data over time to detect risks years
          before diagnosis, enabling early action instead of late treatment.
        </motion.p>

        {/* BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button
          onClick = {handleGetStartedClick}
            className="px-6 py-3 rounded-xl text-white font-semibold text-lg 
            bg-teal-600
            shadow-md hover:shadow-xl hover:bg-teal-800
            transform hover:scale-105 transition-all duration-300"
          >
            Get Started
          </button>
        </motion.div>
      </div>

      {/* RIGHT SIDE EMPTY SPACE (IMPORTANT) */}
      <div className="hidden lg:block flex-1"></div>
    </div>
  );
}