"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type DietGoal, type DietPlan, dietPlans, getDietRecommendation } from "@/data/diet";

const goals: DietGoal[] = ["cut", "bulk", "maintain"];

export default function DietRecommendationPage() {
  const [goal, setGoal] = useState<DietGoal>("maintain");

  const { data, isLoading } = useQuery({ queryKey: ["diet", goal], queryFn: () => getDietRecommendation(goal) });

  const adminPlans = useMemo(() => {
    if (typeof window === "undefined") return [] as DietPlan[];
    try {
      return JSON.parse(localStorage.getItem("gymbuddy-admin-diets") ?? "[]") as DietPlan[];
    } catch {
      return [] as DietPlan[];
    }
  }, []);

  const allPlans = useMemo(() => [...dietPlans, ...adminPlans], [adminPlans]);

  function selectGoal(option: DietGoal) {
    setGoal(option);
    toast.success(`Showing ${option} nutrition plans.`);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-black text-white">Diet Recommendation Center</h1>
      <p className="mt-3 text-zinc-300">
        Explore 50+ coach-inspired nutrition plans covering fat loss, muscle gain, and long-term performance maintenance.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {goals.map((option) => (
          <Button key={option} variant={option === goal ? "default" : "outline"} onClick={() => selectGoal(option)}>
            {option}
          </Button>
        ))}
      </div>

      <Card className="mt-8">
        {isLoading || !data ? (
          <p className="text-zinc-300">Loading your personalized recommendation...</p>
        ) : (
          <div className="space-y-4">
            <Badge>{data.goal} plan</Badge>
            <h2 className="text-xl font-bold text-white">{data.name}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <p>Calories: {data.calories}</p>
              <p>Protein: {data.protein}</p>
              <p>Carbohydrates: {data.carbs}</p>
              <p>Fats: {data.fats}</p>
            </div>
            <ul className="space-y-2 text-zinc-300">
              {data.meals.map((meal) => (
                <li key={meal}>- {meal}</li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {allPlans.map((plan) => (
          <Card key={plan.id}>
            <Badge className="mb-3">{plan.goal}</Badge>
            <h3 className="text-lg font-bold text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-zinc-300">{plan.calories}</p>
            <p className="text-sm text-zinc-300">Protein: {plan.protein}</p>
            <p className="text-sm text-zinc-300">Carbs: {plan.carbs}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
