import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, FileText, ShieldCheck, Wrench, User, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Help() {

  const navigate = useNavigate();

  const handleContactSupport = () => {
    navigate("/contactus")
  }

  const categories = [
    { icon: <FileText className="text-blue-600" />, title: "Getting Started", desc: "Upload reports and begin analysis" },
    { icon: <HelpCircle className="text-purple-600" />, title: "Understanding Results", desc: "Interpret scores and insights" },
    { icon: <ShieldCheck className="text-green-600" />, title: "Data & Privacy", desc: "Learn how your data is handled" },
    { icon: <Wrench className="text-orange-600" />, title: "Troubleshooting", desc: "Fix common issues quickly" },
    { icon: <User className="text-pink-600" />, title: "Account", desc: "Login and account related help" },
  ];

  const faqs = [
    { q: "Is ArogyAI a doctor?", a: "No, ArogyAI provides AI-based insights and does not replace medical professionals." },
    { q: "Can I rely on the results?", a: "Use results as guidance. Always consult a doctor for medical decisions." },
    { q: "Is my data safe?", a: "Yes, your data is securely stored and never shared without consent." },
    { q: "What files are supported?", a: "Currently PDF medical reports are supported." },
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
          Help & Support
        </motion.h1>

        <p className="mt-4 text-gray-500">
          Find answers, understand your reports, and get help quickly.
        </p>

        <div className="mt-8 max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Search help topics..."
            className="pl-10 h-11 rounded-xl"
          />
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-6">
        {categories.map((item, i) => (
          <motion.div whileHover={{ y: -4 }} key={i}>
            <Card className="rounded-xl border bg-white shadow-sm hover:shadow-md transition">
              <CardContent className="p-5 space-y-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100">
                  {item.icon}
                </div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border rounded-xl px-4">
                <AccordionTrigger className="text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-sm">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-sm text-gray-500">
            ⚠️ ArogyAI provides informational insights only and does not replace professional medical advice.
          </p>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-3">
            Still need help?
          </h2>
          <p className="text-gray-500 mb-6">
            Our support team is here for you.
          </p>

          <Button 
          onClick={handleContactSupport}
          className="rounded-xl px-6 py-5 text-sm shadow-sm bg-blue-500 hover:bg-blue-600 text-white transform hover:scale-105 transition-all duration-300">
            Contact Support
          </Button>
        </div>
      </section>

    </div>
    </>
  );
}
