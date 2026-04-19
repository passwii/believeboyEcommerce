"use client";

import React, { useState } from "react";

interface Recipe {
  id?: number;
  category: string;
  title: string;
  image: string;
}

const CATEGORIES = [
  "All",
  "Beef",
  "Chicken",
  "Pork",
  "Seafood",
  "Vegetables",
  "Desserts",
  "Beverages",
];

interface Props {
  recipes: Recipe[];
}

export default function RecipeFilter({ recipes }: Props) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? recipes : recipes.filter((r) => r.category === active);

  return (
    <div>
      {/* Category Pills */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar mb-12 pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`shrink-0 px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest border transition-colors ${
              active === cat
                ? "bg-[#D8272D] border-[#D8272D] text-white"
                : "bg-white border-gray-300 text-gray-600 hover:border-[#D8272D] hover:text-[#D8272D]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((r, i) => (
          <a key={i} href="#" className="group block text-left">
            <div className="relative w-full aspect-square overflow-hidden bg-gray-100 mb-4">
              <img
                src={r.image}
                alt={r.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-3 left-3 bg-[#D8272D] text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1">
                {r.category}
              </span>
            </div>
            <h3 className="text-[13px] font-bold uppercase leading-tight group-hover:text-[#D8272D] transition-colors">
              {r.title}
            </h3>
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="oregon text-[20px]">No recipes found</p>
        </div>
      )}
    </div>
  );
}
