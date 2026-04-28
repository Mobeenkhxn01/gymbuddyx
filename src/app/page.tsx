"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Activity, BrainCircuit, Radar, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { HeroSection } from "@/components/sections/hero";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Personalized Training Programs",
    text: "Structured strength and hypertrophy blocks designed by certified coaches for beginners through advanced athletes.",
    icon: Activity,
  },
  {
    title: "Evidence-Based Nutrition",
    text: "Macro-balanced meal plans aligned with your goal, schedule, and food preferences for sustainable progress.",
    icon: BrainCircuit,
  },
  {
    title: "Production-Ready Tech Stack",
    text: "Built on Next.js, Prisma, Neon, Stripe, and TanStack Query for fast UX and scalable growth.",
    icon: Radar,
  },
  {
    title: "Admin Management Tools",
    text: "Secure admin panel to add diet plans and products so your catalog stays fresh and conversion-focused.",
    icon: ShieldCheck,
  },
  {
    title: "Motion-Led Experience",
    text: "Smooth transitions and interactive layouts that create a premium digital gym experience.",
    icon: Sparkles,
  },
  {
    title: "Built for Performance",
    text: "Static-first architecture delivers fast load times and reliable browsing across devices.",
    icon: Zap,
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
    alt: "Athlete performing deadlift",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80",
    alt: "Strength training equipment in gym",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1600&q=80",
    alt: "Athlete using battle ropes",
  },
  {
    src: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?auto=format&fit=crop&w=1600&q=80",
    alt: "Row of treadmills in fitness club",
  },
  {
    src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1600&q=80",
    alt: "Coach assisting member during session",
  },
  {
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1600&q=80",
    alt: "Athlete with kettlebells",
  },
];

export default function Home() {
  return (
    <div>
      <HeroSection />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-4xl font-black text-white">Why Athletes Choose GymBuddy X</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card>
                  <Icon className="mb-4 h-8 w-8 text-cyan-300" />
                  <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-zinc-300">{feature.text}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <h2 className="mb-8 text-4xl font-black text-white">Inside the Facility</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((image, idx) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              viewport={{ once: true }}
              className="relative h-60 overflow-hidden rounded-2xl border border-cyan-400/20"
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Card className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-black text-white">Training That Fits Real Life</h3>
            <p className="mt-4 text-zinc-300">
              Whether you train before work, after class, or on weekends, our programs are built around realistic schedules.
              You get coaching guidance, practical meal structures, and supplement support that match your daily routine.
            </p>
            <p className="mt-3 text-zinc-300">
              Start with the membership registration page, explore diet plans for your goal, and use the store to stock the
              essentials your program requires.
            </p>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-cyan-400/20">
            <Image
              src="https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=1600&q=80"
              alt="Athlete completing strength workout"
              fill
              className="object-cover"
            />
          </div>
        </Card>
      </section>
    </div>
  );
}
