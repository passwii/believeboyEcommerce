import ShopFilters from '@/components/ShopFilters';
import type { Product } from '@/components/ProductCard';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE}/api/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getAccessories(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE}/api/products/accessories`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ShopPage() {
  const [products, accessories] = await Promise.all([getProducts(), getAccessories()]);
  const allProducts: Product[] = [...products, ...accessories];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Page header */}
      <section className="bg-black w-full py-14 md:py-20 px-6 text-center">
        <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-bold mb-4">
          NiceCooker
        </p>
        <h1 className="oregon text-[36px] md:text-[56px] text-white tracking-wide leading-none mb-4">
          SHOP ALL GRILLS &amp; ACCESSORIES
        </h1>
        <p className="text-sm md:text-base text-gray-300 font-semibold tracking-widest uppercase">
          Quality Gear for Every Grill Master
        </p>
      </section>

      {/* Main content */}
      <main className="flex-1">
        <div className="max-w-[1300px] mx-auto px-4 md:px-6 py-10 md:py-14">
          <ShopFilters products={allProducts} />
        </div>
      </main>
    </div>
  );
}
