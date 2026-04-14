import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function ContactUs() {
  return (
    <>
    <Navbar />
    <div className="bg-white text-gray-900">
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-semibold tracking-tight"
        >
          Get in touch
        </motion.h1>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto">
          Questions about your reports or ArogyAI? We’re here to help.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-10">

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-medium">Send us a message</h2>
              <p className="text-sm text-gray-500">
                We typically respond within 24 hours.
              </p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input placeholder="Your name" />
              </div>

              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" placeholder="you@example.com" />
              </div>

              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Input placeholder="How can we help?" />
              </div>

              <div className="space-y-1.5">
                <Label>Message</Label>
                <Textarea rows={5} placeholder="Write your message..." />
              </div>
            </div>

            <Button className="w-full rounded-xl h-11 bg-blue-500 hover:bg-blue-600 text-white font-medium">
              Send Message
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-2xl border shadow-sm">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-blue-600">
                <Mail size={18} />
                <span className="font-medium">Email Support</span>
              </div>
              <p className="text-gray-600 text-sm">
                support@arogyai.com
              </p>
              <p className="text-xs text-gray-400">
                Response time: within 24 hours
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border shadow-sm">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-medium">Support Categories</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• General Queries</li>
                <li>• Technical Issues</li>
                <li>• Data & Privacy</li>
                <li>• Feedback</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border shadow-sm">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-green-600">
                <ShieldCheck size={18} />
                <span className="font-medium">Privacy First</span>
              </div>
              <p className="text-gray-600 text-sm">
                Your data and conversations are handled securely and
                confidentially.
              </p>
              <p className="text-xs text-gray-400">
                Not for emergency medical use.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
    </>
  );
}
