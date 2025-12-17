"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const scheduleData = {
  day1: [
    { time: "9:00 AM", title: "Registration & Welcome Coffee", type: "General", venue: "Main Hall" },
    { time: "10:00 AM", title: "Opening Keynote: The Future of AI", speaker: "Dr. Sarah Chen", type: "Keynote", venue: "Grand Auditorium" },
    { time: "11:30 AM", title: "Workshop: Building Scalable Cloud Applications", speaker: "Marcus Thompson", type: "Workshop", venue: "Room 101" },
    { time: "1:00 PM", title: "Networking Lunch", type: "Break", venue: "Garden Terrace" },
    { time: "2:30 PM", title: "Panel: Digital Transformation in 2025", type: "Panel", venue: "Main Stage" },
    { time: "4:00 PM", title: "Workshop: Cybersecurity Best Practices", speaker: "Elena Rodriguez", type: "Workshop", venue: "Room 102" },
    { time: "5:30 PM", title: "Welcome Reception & Networking", type: "Networking", venue: "Rooftop Lounge" }
  ],
  day2: [
    { time: "9:00 AM", title: "Morning Coffee & Networking", type: "Break", venue: "Main Hall" },
    { time: "10:00 AM", title: "Keynote: Innovation in Product Design", speaker: "David Kim", type: "Keynote", venue: "Grand Auditorium" },
    { time: "11:30 AM", title: "Workshop: Data Engineering at Scale", speaker: "James Mitchell", type: "Workshop", venue: "Room 101" },
    { time: "1:00 PM", title: "Catered Lunch & Exhibition", type: "Break", venue: "Exhibition Hall" },
    { time: "2:30 PM", title: "Lightning Talks: Tech Innovations", type: "Talks", venue: "Main Stage" },
    { time: "4:00 PM", title: "Workshop: Web3 & Blockchain Applications", speaker: "Priya Patel", type: "Workshop", venue: "Room 103" },
    { time: "6:00 PM", title: "Innovation Awards Ceremony", type: "Award", venue: "Grand Auditorium" }
  ],
  day3: [
    { time: "9:00 AM", title: "Breakfast & Final Networking", type: "Break", venue: "Main Hall" },
    { time: "10:00 AM", title: "Fireside Chat: Lessons from Tech Leaders", type: "Keynote", venue: "Grand Auditorium" },
    { time: "11:30 AM", title: "Workshop: AI Ethics & Responsible Innovation", speaker: "Dr. Sarah Chen", type: "Workshop", venue: "Room 101" },
    { time: "1:00 PM", title: "Closing Lunch", type: "Break", venue: "Garden Terrace" },
    { time: "2:30 PM", title: "Closing Keynote: What's Next?", type: "Keynote", venue: "Grand Auditorium" },
    { time: "4:00 PM", title: "Conference Closing & Goodbyes", type: "General", venue: "Main Hall" }
  ]
};

const typeColors: Record<string, string> = {
  Keynote: "bg-primary/10 text-primary border-primary/20",
  Workshop: "bg-accent/10 text-accent border-accent/20",
  Panel: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Talks: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  Award: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  Networking: "bg-green-500/10 text-green-600 border-green-500/20",
  Break: "bg-muted text-muted-foreground border-muted",
  General: "bg-muted text-muted-foreground border-muted"
};

export function Schedule() {
  const renderScheduleItems = (items: typeof scheduleData.day1) => (
    <div className="space-y-4">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
        >
          <Card className="border-l-4 border-l-primary/30 hover:border-l-primary transition-all hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex items-center gap-2 text-primary font-semibold min-w-[100px]">
                  <Clock className="w-4 h-4" />
                  <span>{item.time}</span>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-start gap-3">
                    <h3 className="text-lg font-semibold flex-1">{item.title}</h3>
                    <Badge variant="outline" className={`${typeColors[item.type]} border`}>
                      {item.type}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {item.speaker && (
                      <span className="font-medium text-foreground">
                        Speaker: {item.speaker}
                      </span>
                    )}
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{item.venue}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section id="schedule" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Event Schedule
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three days of inspiring talks, workshops, and networking
          </p>
        </motion.div>

        <Tabs defaultValue="day1" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 h-auto p-1">
            <TabsTrigger value="day1" className="text-base py-3">
              Day 1
              <span className="hidden sm:inline ml-2 text-muted-foreground">- March 15</span>
            </TabsTrigger>
            <TabsTrigger value="day2" className="text-base py-3">
              Day 2
              <span className="hidden sm:inline ml-2 text-muted-foreground">- March 16</span>
            </TabsTrigger>
            <TabsTrigger value="day3" className="text-base py-3">
              Day 3
              <span className="hidden sm:inline ml-2 text-muted-foreground">- March 17</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="day1" className="mt-6">
            {renderScheduleItems(scheduleData.day1)}
          </TabsContent>
          
          <TabsContent value="day2" className="mt-6">
            {renderScheduleItems(scheduleData.day2)}
          </TabsContent>
          
          <TabsContent value="day3" className="mt-6">
            {renderScheduleItems(scheduleData.day3)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
