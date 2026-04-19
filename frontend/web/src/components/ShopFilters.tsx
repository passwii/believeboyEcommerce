'use client';

import { useState, useMemo } from 'react';
import { ProductCard, type Product } from '@/components/ProductCard';

const FILTERS = ['All', 'Gas Grills', 'Griddles', 'Pellet Smokers', 'Pizza Ovens', 'Accessories'];

type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'top_rated';

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Featured',
  price_asc: 'Price: Low to High',
  price_desc: 'Price: High to Low',
  top_rated: 'Top Rated',
};

interface ShopFiltersProps {
  products: Product[];
}

function getCategory(id: number): string {
  if (id <= 5) return 'Gas Grills';
  if (id === 7 || id === 8 || id === 9) return 'Griddles';
  if (id === 10 || id === 12) return 'Pellet Smokers';
  if (id === 6) return 'Pizza Ovens';
  return 'Accessories';
}

export default function ShopFilters({ products }: ShopFiltersProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortOption, setSortOption] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    let result = activeFilter === 'All'
      ? products
      : products.filter((p) => getCategory(p.id) === activeFilter);

    switch (sortOption) {
      case 'price_asc':
        result = [...result].sort((a, b) => (a.price ?? 299) - (b.price ?? 299));
        break;
      case 'price_desc':
        result = [...result].sort((a, b) => (b.price ?? 299) - (a.price ?? 299));
        break;
      case 'top_rated':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured — keep API order
        break;
    }

    return result;
  }, [products, activeFilter, sortOption]);

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-8">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
              activeFilter === filter
                ? 'bg-[#D8272D] text-white border-[#D8272D]'
                : 'bg-white text-black border-gray-300 hover:border-[#D8272D] hover:text-[#D8272D]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Sort bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <p className="text-sm text-gray-600 font-semibold">
          Showing <span className="text-black">{filtered.length}</span> results
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Sort by:
          </label>
          <select
            id="sort"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="text-sm border border-gray-300 px-3 py-1.5 font-semibold text-gray-700 focus:outline-none focus:border-[#D8272D] cursor-pointer"
          >
            {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="oregon text-2xl text-gray-400 mb-2">No products found</p>
          <p className="text-sm text-gray-500">Try a different filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
