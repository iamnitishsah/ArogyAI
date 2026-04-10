import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Brain, BarChart3, Activity } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function HowToUse() {
  const steps = [
    {
      icon: <Upload className="text-blue-600" />,
      title: "Upload Your Report",
      desc: "Upload your medical report in PDF format.",
    },
    {
      icon: <Brain className="text-purple-600" />,
      title: "AI Processing",
      desc: "Our AI analyzes your health data.",
    },
    {
      icon: <BarChart3 className="text-green-600" />,
      title: "Get Insights",
      desc: "Receive structured health analysis.",
    },
    {
      icon: <Activity className="text-pink-600" />,
      title: "Take Action",
      desc: "Use insights to improve your health.",
    },
  ];

  return (

    <>
    <Navbar />
    <div className="bg-white text-gray-900">

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold tracking-tight"
        >
          How to Use ArogyAI
        </motion.h1>

        <p className="mt-4 text-gray-500">
          Analyze your medical reports in just a few simple steps.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <motion.div key={i} whileHover={{ y: -4 }}>
            <Card className="rounded-xl border shadow-sm hover:shadow-md transition">
              <CardContent className="p-5 space-y-3 text-center">
                <div className="flex justify-center">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="text-center pb-10">
        <p className="text-sm text-gray-500">
          ⚠️ ArogyAI provides informational insights only and does not replace
          professional medical advice.
        </p>
      </section>

      <section className="text-center pb-24">
        <Button className="rounded-xl px-6 py-5 text-sm shadow-sm bg-blue-500">
          Upload Report
        </Button>
      </section>

    </div>
    </>
  );
}