"use client";

import { useMemo } from "react";
import Image from "next/image";
import { CreditCard } from "lucide-react";
import toast from "react-hot-toast";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { stripeClientPromise } from "@/lib/client-integrations";
import { type Product, products } from "@/lib/store";

async function checkoutDemo(priceId: string, productName: string) {
  if (!stripeClientPromise) {
    toast.error(`Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to enable checkout for ${productName}.`);
    return;
  }

  await stripeClientPromise;
  toast.success(`Stripe is ready for ${productName}. Connect your Checkout Session endpoint.`);
  console.info("Selected Stripe price", priceId);
}

export default function StorePage() {
  const adminProducts = useMemo(() => {
    if (typeof window === "undefined") return [] as Product[];
    try {
      return JSON.parse(localStorage.getItem("gymbuddy-admin-products") ?? "[]") as Product[];
    } catch {
      return [] as Product[];
    }
  }, []);

  const allProducts = useMemo(() => [...products, ...adminProducts], [adminProducts]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-black text-white">Performance Nutrition Store</h1>
      <p className="mt-3 text-zinc-300">
        Shop trusted supplements used by strength athletes, bodybuilders, and endurance trainees.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allProducts.map((product) => (
          <Card key={product.id}>
            <div className="relative h-56 overflow-hidden rounded-xl">
              <Image src={product.image} alt={product.name} fill className="object-cover" />
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-white">{product.name}</h2>
              <Badge>${product.price}</Badge>
            </div>
            <p className="mt-1 text-xs uppercase text-cyan-200">{product.category}</p>
            <p className="mt-2 text-zinc-300">{product.description}</p>
            <Button className="mt-5 w-full" onClick={() => checkoutDemo(product.stripePriceId, product.name)}>
              <CreditCard className="mr-2 h-4 w-4" />
              Buy with Stripe
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
