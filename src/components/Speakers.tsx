"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const speakers = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief AI Researcher",
    company: "TechVision Labs",
    bio: "Leading expert in artificial intelligence and machine learning with 15+ years of experience. Pioneer in ethical AI development.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    expertise: ["AI Ethics", "Machine Learning", "Neural Networks"]
  },
  {
    name: "Marcus Thompson",
    role: "Founder & CEO",
    company: "CloudScale Systems",
    bio: "Serial entrepreneur and cloud architecture visionary. Built multiple unicorn startups from the ground up.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    expertise: ["Cloud Computing", "Entrepreneurship", "Scalability"]
  },
  {
    name: "Priya Patel",
    role: "Head of Innovation",
    company: "Global Tech Solutions",
    bio: "Transforming businesses through digital innovation and emerging technologies. TEDx speaker and bestselling author.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    expertise: ["Digital Transformation", "Innovation", "Web3"]
  },
  {
    name: "James Mitchell",
    role: "VP of Engineering",
    company: "DataFlow Inc",
    bio: "Expert in building high-performance distributed systems at scale. Former tech lead at major tech companies.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    expertise: ["System Design", "Data Engineering", "DevOps"]
  },
  {
    name: "Elena Rodriguez",
    role: "Security Architect",
    company: "CyberShield",
    bio: "Cybersecurity leader specializing in zero-trust architecture and threat intelligence. White hat hacker turned educator.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
    expertise: ["Cybersecurity", "Zero Trust", "Threat Detection"]
  },
  {
    name: "David Kim",
    role: "Product Visionary",
    company: "NextGen Ventures",
    bio: "Product strategy expert helping companies build products users love. Advisor to Fortune 500 companies.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    expertise: ["Product Strategy", "UX Design", "Growth"]
  }
];

export function Speakers() {
  return (
    <section className="py-24 px-4 bg-primary/5">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our Speakers
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn from industry pioneers and thought leaders
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-primary/30 transition-all hover:shadow-xl group overflow-hidden">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-20 h-20 border-4 border-primary/10 group-hover:border-primary/30 transition-all">
                      <AvatarImage src={speaker.image} alt={speaker.name} />
                      <AvatarFallback className="text-xl">{speaker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold mb-1">{speaker.name}</h3>
                      <p className="text-sm font-medium text-primary">{speaker.role}</p>
                      <p className="text-sm text-muted-foreground">{speaker.company}</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {speaker.bio}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {speaker.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
