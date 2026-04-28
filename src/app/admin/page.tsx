"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type DietGoal, type DietPlan } from "@/data/diet";
import { type Product } from "@/lib/store";

const ADMIN_EMAIL = "admin@gymbuddyx.com";
const ADMIN_PASS = "admin123";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin(formData: FormData) {
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setIsLoggedIn(true);
      toast.success("Admin login successful.");
      return;
    }

    toast.error("Invalid admin credentials.");
  }

  function addProduct(formData: FormData) {
    const product: Product = {
      id: `admin-${Date.now()}`,
      name: String(formData.get("name") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      category: String(formData.get("category") || "protein").toLowerCase() as Product["category"],
      price: Number(formData.get("price") || 0),
      image: String(formData.get("image") || "").trim(),
      stripePriceId: String(formData.get("stripePriceId") || "price_manual"),
    };

    const validCategories = new Set(["creatine", "protein", "preworkout", "recovery"]);

    if (!product.name || !product.description || !product.image || !product.price || !validCategories.has(product.category)) {
      toast.error("Please enter complete product details and a valid category.");
      return;
    }

    const items = JSON.parse(localStorage.getItem("gymbuddy-admin-products") ?? "[]") as Product[];
    items.push(product);
    localStorage.setItem("gymbuddy-admin-products", JSON.stringify(items));
    toast.success(`${product.name} added to store.`);
  }

  function addDietPlan(formData: FormData) {
    const goal = String(formData.get("goal") || "maintain").toLowerCase() as DietGoal;
    const plan: DietPlan = {
      id: `admin-plan-${Date.now()}`,
      name: String(formData.get("name") || "").trim(),
      goal,
      calories: String(formData.get("calories") || "").trim(),
      protein: String(formData.get("protein") || "").trim(),
      carbs: String(formData.get("carbs") || "").trim(),
      fats: String(formData.get("fats") || "").trim(),
      meals: String(formData.get("meals") || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    const validGoals = new Set(["cut", "bulk", "maintain"]);

    if (!plan.name || !validGoals.has(plan.goal) || !plan.calories || plan.meals.length < 3) {
      toast.error("Please add a valid plan name, goal, calories, and at least 3 meals.");
      return;
    }

    const plans = JSON.parse(localStorage.getItem("gymbuddy-admin-diets") ?? "[]") as DietPlan[];
    plans.push(plan);
    localStorage.setItem("gymbuddy-admin-diets", JSON.stringify(plans));
    toast.success(`${plan.name} added to diet plans.`);
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-black text-white">Admin Panel</h1>
      <p className="mt-3 text-zinc-300">Manage storefront products and coaching diet plans from one place.</p>

      {!isLoggedIn ? (
        <Card className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-white">Admin Login</h2>
          <form action={handleLogin} className="space-y-4">
            <Input name="email" type="email" placeholder="Admin email" required />
            <Input name="password" type="password" placeholder="Password" required />
            <Button type="submit">Login</Button>
          </form>
          <p className="mt-3 text-xs text-zinc-400">Demo credentials: admin@gymbuddyx.com / admin123</p>
        </Card>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="mb-4 text-xl font-bold text-white">Add Product</h2>
            <form action={addProduct} className="space-y-3">
              <Input name="name" placeholder="Product name" required />
              <Input name="description" placeholder="Product description" required />
              <Input name="category" placeholder="creatine | protein | preworkout | recovery" required />
              <Input name="price" type="number" placeholder="Price in USD" required />
              <Input name="image" placeholder="Unsplash image URL" required />
              <Input name="stripePriceId" placeholder="Stripe Price ID (optional for demo)" />
              <Button type="submit">Add Product</Button>
            </form>
          </Card>

          <Card>
            <h2 className="mb-4 text-xl font-bold text-white">Add Diet Plan</h2>
            <form action={addDietPlan} className="space-y-3">
              <Input name="name" placeholder="Plan name" required />
              <Input name="goal" placeholder="cut | bulk | maintain" required />
              <Input name="calories" placeholder="Calories range" required />
              <Input name="protein" placeholder="Protein range" required />
              <Input name="carbs" placeholder="Carb range" required />
              <Input name="fats" placeholder="Fat range" required />
              <Textarea name="meals" placeholder="Add one meal per line, at least 3 lines" required />
              <Button type="submit">Add Diet Plan</Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
