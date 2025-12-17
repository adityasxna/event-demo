"use client";

import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToSchedule = () => {
    document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-blue-950">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2011&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/60 via-purple-950/80 to-blue-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,60,240,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(255,180,50,0.08),transparent_50%)]" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
              <div className="inline-block px-4 py-2 bg-violet-500/20 backdrop-blur-sm border border-violet-400/30 rounded-full text-violet-200 font-medium text-sm mb-4 shadow-lg">
                Early Bird Registration Now Open
              </div>
            
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                TechSummit 2025
              </h1>
              
              <p className="text-2xl md:text-3xl font-medium text-white/90 max-w-3xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                Where Innovation Meets Inspiration
              </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg"
          >
              <div className="flex items-center gap-2 text-white/80">
                <Calendar className="w-5 h-5 text-violet-300" />
                <span className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">March 15-17, 2025</span>
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-white/40" />
              <div className="flex items-center gap-2 text-white/80">
                <MapPin className="w-5 h-5 text-amber-300" />
                <span className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">San Francisco Convention Center</span>
              </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            Join 5,000+ professionals, innovators, and thought leaders for three days of 
            groundbreaking talks, hands-on workshops, and unparalleled networking opportunities.
          </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all pointer-events-auto cursor-pointer"
                onClick={scrollToRegistration}
              >
                Register Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 rounded-full border-2 pointer-events-auto cursor-pointer"
                onClick={scrollToSchedule}
              >
                View Schedule
              </Button>
            </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
              className="pt-12 text-sm"
            >
                <p className="text-white/60 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">Trusted by leading companies worldwide</p>
            </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
