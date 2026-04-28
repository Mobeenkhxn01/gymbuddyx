"use client";

import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { z } from "zod";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(8),
  goal: z.string().min(8),
});

export default function ContactPage() {
  function onSubmit(formData: FormData) {
    const payload = {
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      goal: String(formData.get("goal") || ""),
    };

    const result = schema.safeParse(payload);
    if (!result.success) {
      toast.error("Please provide valid registration details before submitting.");
      return;
    }

    const entries = JSON.parse(localStorage.getItem("gymbuddy-registrations") ?? "[]") as typeof payload[];
    entries.push(payload);
    localStorage.setItem("gymbuddy-registrations", JSON.stringify(entries));

    toast.success("Registration submitted. Our team will contact you within 24 hours.");
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black text-white">
        Contact and Membership Registration
      </motion.h1>
      <p className="mt-3 text-zinc-300">
        Tell us your training goal and preferred schedule. A coach will review your profile and share a personalized onboarding plan.
      </p>

      <Card className="mt-8">
        <form action={onSubmit} className="space-y-4">
          <Input name="fullName" placeholder="Full name" required />
          <Input name="email" type="email" placeholder="Email address" required />
          <Input name="phone" placeholder="Phone number" required />
          <Textarea name="goal" placeholder="Example: I want to lose 8 kg and improve strength in 4 months." required />
          <Button type="submit">Submit Registration</Button>
        </form>
      </Card>
    </div>
  );
}
