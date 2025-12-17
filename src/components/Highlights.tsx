"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Mic2, Lightbulb, Users, Trophy } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Mic2,
    title: "Keynote Talks",
    description: "Hear from visionary leaders shaping the future of technology and innovation.",
    color: "text-primary",
    bgColor: "bg-primary/10"
  },
  {
    icon: Lightbulb,
    title: "Expert Workshops",
    description: "Hands-on sessions covering AI, Web3, Cloud Computing, and emerging technologies.",
    color: "text-accent",
    bgColor: "bg-accent/10"
  },
  {
    icon: Users,
    title: "Networking Events",
    description: "Connect with industry peers, potential partners, and thought leaders.",
    color: "text-primary",
    bgColor: "bg-primary/10"
  },
  {
    icon: Trophy,
    title: "Innovation Awards",
    description: "Celebrate breakthrough projects and recognize outstanding achievements.",
    color: "text-accent",
    bgColor: "bg-accent/10"
  }
];

export function Highlights() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience the Future
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three days packed with insights, learning, and connections
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-primary/30 transition-all hover:shadow-lg group">
                  <CardContent className="p-6 space-y-4">
                    <div className={`w-14 h-14 rounded-xl ${highlight.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 ${highlight.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold">{highlight.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
