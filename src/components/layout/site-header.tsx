"use client";

import Link from "next/link";
import { Dumbbell, Lock } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/diet-recommendation", label: "Diet AI" },
  { href: "/store", label: "Store" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-400/15 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-cyan-300">
          <Dumbbell className="h-5 w-5" />
          <span className="text-lg font-bold tracking-wide">GYMBUDDY X</span>
        </Link>
        <nav className="flex items-center gap-4">
          {navItems.map((item) => (
            <motion.div key={item.href} whileHover={{ y: -1 }}>
              <Link className="text-sm text-zinc-200 transition hover:text-cyan-300" href={item.href}>
                {item.label}
              </Link>
            </motion.div>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded-md border border-cyan-400/40 px-3 py-1.5 text-sm text-cyan-200 transition hover:bg-cyan-400/10"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
