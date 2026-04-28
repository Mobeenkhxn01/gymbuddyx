export type DietGoal = "cut" | "bulk" | "maintain";

export type DietPlan = {
  id: string;
  name: string;
  goal: DietGoal;
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
  meals: string[];
};

const planTemplates = [
  {
    name: "Hypertrophy Split Nutrition",
    meals: ["Greek yogurt with berries and chia", "Chicken breast, brown rice, mixed vegetables", "Whey isolate shake and banana", "Salmon, quinoa, spinach salad"],
  },
  {
    name: "Strength Day Fuel Plan",
    meals: ["Omelette with whole-grain toast", "Lean beef bowl with sweet potato", "Cottage cheese with almonds", "Turkey stir-fry with jasmine rice"],
  },
  {
    name: "Body Recomposition Protocol",
    meals: ["Overnight oats with peanut butter", "Grilled paneer wrap with salad", "Apple with peanut butter", "Baked fish with roasted vegetables"],
  },
  {
    name: "Endurance Athlete Plan",
    meals: ["Banana oat pancakes with honey", "Chicken pasta with olive oil", "Dates and yogurt", "Rice, tofu, and vegetable curry"],
  },
  {
    name: "Office Athlete Meal Plan",
    meals: ["Scrambled eggs with avocado", "Meal-prep chicken burrito bowl", "Protein smoothie with oats", "Lentil soup and grilled chicken"],
  },
];

const coaches = ["Coach Arjun", "Coach Meera", "Coach Daniel", "Coach Sofia", "Coach Rehan"];

function macroByGoal(goal: DietGoal, index: number) {
  if (goal === "cut") {
    return {
      calories: `${1850 + (index % 6) * 80}-${2100 + (index % 6) * 80} kcal`,
      protein: `${165 + (index % 4) * 5}-${185 + (index % 4) * 5}g`,
      carbs: `${125 + (index % 5) * 15}-${155 + (index % 5) * 15}g`,
      fats: `${48 + (index % 4) * 4}-${60 + (index % 4) * 4}g`,
    };
  }

  if (goal === "bulk") {
    return {
      calories: `${2850 + (index % 6) * 90}-${3200 + (index % 6) * 90} kcal`,
      protein: `${180 + (index % 4) * 5}-${205 + (index % 4) * 5}g`,
      carbs: `${315 + (index % 5) * 20}-${380 + (index % 5) * 20}g`,
      fats: `${72 + (index % 4) * 4}-${86 + (index % 4) * 4}g`,
    };
  }

  return {
    calories: `${2250 + (index % 6) * 75}-${2550 + (index % 6) * 75} kcal`,
    protein: `${155 + (index % 4) * 5}-${180 + (index % 4) * 5}g`,
    carbs: `${220 + (index % 5) * 18}-${270 + (index % 5) * 18}g`,
    fats: `${58 + (index % 4) * 4}-${72 + (index % 4) * 4}g`,
  };
}

const GOALS: DietGoal[] = ["cut", "bulk", "maintain"];

export const dietPlans: DietPlan[] = Array.from({ length: 50 }, (_, i) => {
  const goal = GOALS[i % GOALS.length];
  const template = planTemplates[i % planTemplates.length];
  const coach = coaches[i % coaches.length];
  const macros = macroByGoal(goal, i);

  return {
    id: `plan-${i + 1}`,
    name: `${template.name} - Week ${Math.floor(i / 5) + 1} (${coach})`,
    goal,
    ...macros,
    meals: template.meals,
  };
});

export async function getDietRecommendation(goal: DietGoal) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return dietPlans.find((plan) => plan.goal === goal) ?? dietPlans[0];
}
