import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import QuantitySelector from '@/components/QuantitySelector';
import ProductAccordion from '@/components/ProductAccordion';
import { ProductCard } from '@/components/ProductCard';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface Product {
  id: number;
  sku: string;
  name: string;
  image: string;
  rating: number;
  review_count: number;
  price?: number | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

async function getAllProducts(): Promise<Product[]> {
  try {
    const [products, accessories] = await Promise.all([
      fetch(`${API_BASE}/api/products`, { cache: 'no-store' }).then((r) => r.json()),
      fetch(`${API_BASE}/api/products/accessories`, { cache: 'no-store' }).then((r) => r.json()),
    ]);
    return [...(products ?? []), ...(accessories ?? [])];
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const products = await getAllProducts();
  const product = products.find((p) => p.id === Number(id));
  return {
    title: product ? `${product.name} | NiceCooker` : 'Product Not Found | NiceCooker',
    description: product?.name ?? 'Product details for NiceCooker.',
  };
}

function StarRating({ rating, showCount, count }: { rating: number; showCount?: boolean; count?: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="text-[#D8272D] flex space-x-[2px]">
        {[...Array(5)].map((_, i) => (
          <i
            key={i}
            className={
              i < full
                ? 'fa-solid fa-star text-sm'
                : i === full && half
                ? 'fa-solid fa-star-half-stroke text-sm'
                : 'fa-regular fa-star text-sm'
            }
          />
        ))}
      </div>
      {showCount && <span className="text-xs text-gray-500 ml-1">({count?.toLocaleString()})</span>}
    </div>
  );
}

function getCategory(id: number): string {
  if (id <= 5) return 'Gas Grills';
  if (id === 7 || id === 8 || id === 9) return 'Griddles';
  if (id === 10 || id === 12) return 'Pellet Smokers';
  if (id === 6) return 'Pizza Ovens';
  return 'Accessories';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildSpecTable(product: Product): { label: string; value: any }[] {
  return [
    { label: 'SKU', value: product.sku },
    { label: 'Category', value: getCategory(product.id) },
    { label: 'Rating', value: `${product.rating} / 5.0` },
    { label: 'Reviews', value: product.review_count.toLocaleString() },
  ];
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const products = await getAllProducts();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  const displayPrice = product.price ?? 299;

  const fallbackImage =
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80';

  const specs = buildSpecTable(product);

  const accordionItems = [
    {
      title: 'Description',
      content: (
        <p>
          The {product.name} is built for serious grilling performance. Featuring a durable
          stainless steel construction, powerful burners, and ample cooking space, this grill is
          designed to deliver restaurant-quality results in your backyard. Easy-start ignition,
          consistent heat distribution, and premium materials make it a reliable choice for every
          grilling session.
        </p>
      ),
    },
    {
      title: 'Specifications',
      content: (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {specs.map((s) => (
            <div key={s.label}>
              <dt className="text-xs font-bold uppercase text-gray-500 tracking-wider">{s.label}</dt>
              <dd className="text-sm text-black font-semibold mt-0.5">{s.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: 'Warranty Info',
      content: (
        <p>
          This product is covered by NiceCooker&apos;s standard manufacturer warranty. Register your
          product within 30 days of purchase to activate full warranty coverage. Warranty covers
          defects in materials and workmanship under normal residential use. Does not cover damage
          from improper use, accidents, or normal wear and tear.
        </p>
      ),
    },
    {
      title: 'Shipping & Returns',
      content: (
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <strong>Shipping:</strong> This item ships via standard freight carrier. Estimated
            delivery time is 5–10 business days. A representative will contact you to schedule
            delivery appointment.
          </p>
          <p>
            <strong>Returns:</strong> Accepts returns within 30 days of delivery in original
            packaging. Customer is responsible for return shipping costs. Refunds issued to original
            payment method within 5–7 business days of receipt.
          </p>
        </div>
      ),
    },
  ];

  const related = products
    .filter((p) => p.id !== product.id && getCategory(p.id) === getCategory(product.id))
    .slice(0, 4);

  const fallbackRelated = related.length < 4
    ? [
        ...related,
        ...products
          .filter((p) => p.id !== product.id && !related.find((r) => r.id === p.id))
          .slice(0, 4 - related.length),
      ]
    : related;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="max-w-[1300px] mx-auto px-4 md:px-6 py-6">
          {/* Breadcrumb */}
          <nav className="text-xs text-gray-500 mb-8 font-semibold uppercase tracking-wider">
            <Link href="/" className="hover:text-[#D8272D] transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-[#D8272D] transition-colors">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-black">{product.name}</span>
          </nav>

          {/* Main product section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16">
            {/* Left: Image */}
            <div>
              <div className="relative w-full aspect-square bg-[#F6F6F6] overflow-hidden mb-3">
                <Image
                  src={product.image || fallbackImage}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={() => {}}
                />
              </div>
              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {[product.image, fallbackImage].map((src, i) => (
                  <div
                    key={i}
                    className="relative w-20 h-20 flex-shrink-0 border border-gray-200 bg-[#F6F6F6] overflow-hidden"
                  >
                    <Image
                      src={src}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex flex-col">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">
                {product.sku}
              </p>
              <h1 className="oregon text-[28px] md:text-[36px] text-black leading-tight mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={product.rating} showCount count={product.review_count} />
                <span className="text-sm font-bold text-black">{product.rating}</span>
              </div>

              <div className="mb-6">
                {product.price !== null && product.price !== undefined ? (
                  <p className="text-[32px] font-bold text-[#D8272D] leading-none">
                    ${product.price.toFixed(2)}
                  </p>
                ) : (
                  <p className="text-[32px] font-bold text-[#D8272D] leading-none">
                    ${displayPrice.toFixed(2)}
                  </p>
                )}
              </div>

              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                Experience premium outdoor cooking with the {product.name}. Engineered for
                performance and built to last, this grill delivers even heat distribution and
                powerful burners for the perfect sear every time.
              </p>

              <div className="flex items-center gap-4 mb-6">
                <QuantitySelector />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <button className="btn-primary px-8 py-3.5 text-xs uppercase tracking-widest flex-1">
                  Add to Cart
                </button>
                <button className="btn-secondary px-8 py-3.5 text-xs uppercase tracking-widest flex-1">
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {[
                    'Premium stainless steel construction',
                    'Powerful burners for even heat distribution',
                    'Spacious cooking area for large gatherings',
                    'Easy-start electronic ignition',
                    'Durable, weather-resistant design',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                      <i className="fa-solid fa-check text-[#D8272D] text-[10px] mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Product details accordion */}
          <section className="mb-16">
            <h2 className="oregon text-[28px] md:text-[32px] text-black mb-6">
              PRODUCT DETAILS
            </h2>
            <ProductAccordion items={accordionItems} />
          </section>

          {/* Related products */}
          {fallbackRelated.length > 0 && (
            <section className="mb-16">
              <h2 className="oregon text-[28px] md:text-[36px] text-black mb-8 text-center">
                YOU MAY ALSO LIKE
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {fallbackRelated.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
