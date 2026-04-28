"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1400&q=80"
        alt="Modern strength training facility"
        fill
        className="object-cover opacity-35"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/70 to-black" />
      <div className="relative mx-auto max-w-6xl px-6 py-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge>Strength. Nutrition. Recovery.</Badge>
          <h1 className="mt-6 max-w-3xl text-5xl font-black leading-tight text-white md:text-6xl">
            High-performance coaching for real results.
            <span className="text-cyan-300"> Built for serious training.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-300">
            GymBuddy X combines evidence-based workout programming, practical meal planning,
            and high-quality supplementation in one premium training platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact">
              <Button size="lg">Book a Coaching Call</Button>
            </Link>
            <Link href="/store">
              <Button size="lg" variant="outline">
                Shop Athlete Supplements
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
