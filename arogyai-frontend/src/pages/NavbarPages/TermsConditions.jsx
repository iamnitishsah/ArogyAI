import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";

export default function TermsAndConditions() {
  const [accepted, setAccepted] = useState(false);

  const navigate = useNavigate();

  const handleNavigation = () => {
    if (accepted) {
      navigate("/signup");
    }
  }

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl"
      >
        <Card className="rounded-2xl shadow-xl border border-gray-200">
          <CardContent className="p-6">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">
                Terms & Conditions
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Please read carefully before using ArogyAI
              </p>
            </div>

            <ScrollArea className="h-100 pr-4">
              <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
                <section>
                  <h2 className="font-medium text-gray-900 mb-1">
                    1. Acceptance of Terms
                  </h2>
                  <p>
                    By using ArogyAI, you agree to these terms and conditions.
                  </p>
                </section>

                <section>
                  <h2 className="font-medium text-gray-900 mb-1">
                    2. Medical Disclaimer
                  </h2>
                  <p>
                    ArogyAI provides AI-generated insights which are not a
                    substitute for professional medical advice.
                  </p>
                </section>

                <section>
                  <h2 className="font-medium text-gray-900 mb-1">
                    3. Data Usage & Consent
                  </h2>
                  <p>
                    By uploading reports, you consent to secure storage and AI
                    processing of your medical data.
                  </p>
                </section>

                <section>
                  <h2 className="font-medium text-gray-900 mb-1">
                    4. Privacy & Security
                  </h2>
                  <p>
                    We implement security measures but cannot guarantee 100%
                    protection.
                  </p>
                </section>

                <section>
                  <h2 className="font-medium text-gray-900 mb-1">
                    5. Limitation of Liability
                  </h2>
                  <p>
                    ArogyAI is not responsible for decisions made based on
                    AI-generated outputs.
                  </p>
                </section>
              </div>
            </ScrollArea>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={accepted}
                  onCheckedChange={() => setAccepted(!accepted)}
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  I agree to the Terms & Conditions
                </label>
              </div>

              <Button
                onClick={handleNavigation}
                disabled={!accepted}
                className="px-6 py-3 rounded-xl text-white font-semibold text-lg bg-teal-600 shadow-md hover:shadow-xl hover:bg-teal-800 transform hover:scale-105 transition-all duration-300 "
              >
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
    </>
  );
}
