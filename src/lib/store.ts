export type Product = {
  id: string;
  name: string;
  description: string;
  category: "creatine" | "protein" | "preworkout" | "recovery";
  price: number;
  image: string;
  stripePriceId: string;
};

const imagePool = [
  "https://images.unsplash.com/photo-1612532275214-e4ca76d0e4d1?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1579722821273-0f6c5d44362f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
];

const categories: Product["category"][] = ["creatine", "protein", "preworkout", "recovery"];
const brands = ["Optimum Nutrition", "MuscleBlaze", "MyProtein", "Dymatize", "Universal Nutrition"];
const flavors = ["Chocolate", "Vanilla", "Mango", "Berry", "Mocha"];

function baseName(category: Product["category"]) {
  if (category === "creatine") return "Creatine Monohydrate";
  if (category === "protein") return "Whey Protein Isolate";
  if (category === "preworkout") return "Pre-Workout Blend";
  return "Recovery Electrolyte Formula";
}

function baseDescription(category: Product["category"]) {
  if (category === "creatine") return "Micronized creatine designed to support repeated high-intensity training and faster recovery between sets.";
  if (category === "protein") return "High-quality whey isolate providing fast-absorbing protein to support lean muscle repair after workouts.";
  if (category === "preworkout") return "Balanced pre-workout mix with caffeine, citrulline, and beta-alanine for focus, pumps, and training energy.";
  return "Hydration and recovery formula with electrolytes and amino acids for post-session rehydration and muscle support.";
}

export const products: Product[] = Array.from({ length: 50 }, (_, i) => {
  const idx = i + 1;
  const category = categories[i % categories.length];
  const brand = brands[i % brands.length];
  const flavor = flavors[i % flavors.length];

  return {
    id: `product-${idx}`,
    name: `${brand} ${baseName(category)} - ${flavor}`,
    description: baseDescription(category),
    category,
    price: 24 + (idx % 14) * 4,
    image: imagePool[i % imagePool.length],
    stripePriceId: `price_live_ready_${idx}`,
  };
});
