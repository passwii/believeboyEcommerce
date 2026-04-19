import React from "react";
import RecipeFilter from "@/components/RecipeFilter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const metadata = {
  title: "Grilling Recipes - NiceCooker",
  description:
    "Delicious grilling recipes from the NiceCooker kitchen. From steaks to desserts, find your next favorite grill recipe.",
};

interface Recipe {
  id?: number;
  category: string;
  title: string;
  image: string;
}

async function getRecipes(): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/api/recipes`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

const HARDCODE_RECIPES: Recipe[] = [
  {
    category: "Beef",
    title: "Reverse Sear Ribeye Steak",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
  },
  {
    category: "Pork",
    title: "Smoked Pulled Pork Shoulder",
    image:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80",
  },
  {
    category: "Seafood",
    title: "Grilled Cedar Plank Salmon",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
  },
  {
    category: "Desserts",
    title: "Grilled Peach Cobbler",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
  },
];

export default async function RecipesPage() {
  const apiRecipes = await getRecipes();
  const allRecipes: Recipe[] = [...apiRecipes, ...HARDCODE_RECIPES];

  const featuredRecipe: Recipe = {
    category: "Beef",
    title: "Smoked Brisket Flat",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="bg-black py-14 px-6 text-center">
        <h1 className="oregon text-white text-[48px] tracking-[0.15em] leading-none">
          RECIPES
        </h1>
        <p className="text-gray-400 text-[13px] mt-3 tracking-wide">
          From the NiceCooker Kitchen
        </p>
      </div>

      {/* Featured Recipe */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 py-12">
        <div className="relative w-full overflow-hidden bg-black">
          <div className="relative w-full aspect-[21/7] md:aspect-[21/8] overflow-hidden">
            <img
              src={featuredRecipe.image}
              alt={featuredRecipe.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8 md:px-16">
              <div className="max-w-lg text-white">
                <span className="inline-block bg-[#D8272D] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 mb-4">
                  Featured Recipe
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-2">
                  {featuredRecipe.category}
                </span>
                <h2 className="oregon text-[28px] md:text-[40px] leading-[0.95] tracking-wide mb-4">
                  {featuredRecipe.title}
                </h2>
                <p className="text-[13px] text-gray-200 leading-[1.8] mb-6">
                  Low-and-slow smoking technique meets perfectly seasoned brisket for the most
                  tender, bark-forward results you&apos;ve ever achieved on your NiceCooker.
                </p>
                <a
                  href="#"
                  className="btn-primary px-8 py-3.5 text-[11px] uppercase tracking-widest inline-block"
                >
                  View Recipe
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Grid with Filter */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 pb-20">
        <h2 className="oregon text-[28px] tracking-wide mb-8">ALL RECIPES</h2>
        <RecipeFilter recipes={allRecipes} />
      </section>

      {/* Newsletter CTA */}
      <section className="bg-[#1B322E] py-16 px-6 text-white border-b border-gray-800">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="mb-8 md:mb-0 max-w-lg">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D8272D] mb-3">
              Join The NiceCooker Community
            </p>
            <h3 className="oregon text-3xl md:text-[38px] leading-[1.1] tracking-wide">
              A GATHERING GROUND FOR GOOD STORIES &amp; BETTER FOOD
            </h3>
          </div>
          <form className="w-full md:w-[45%] relative border-b border-gray-500 pb-2 flex group">
            <input
              type="email"
              placeholder="YOUR.NAME@EMAIL.COM*"
              className="w-full bg-transparent border-none outline-none py-1 text-sm text-gray-200 placeholder-gray-400 font-bold tracking-wider"
            />
            <button
              type="submit"
              className="absolute right-0 top-1 text-gray-400 group-hover:text-[#D8272D] transition-colors duration-300"
            >
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
