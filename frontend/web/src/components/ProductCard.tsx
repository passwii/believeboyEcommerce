import Link from "next/link";

export type Product = {
  id: number;
  sku: string;
  name: string;
  image: string;
  rating: number;
  review_count: number;
  price?: number | null;
};

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  return (
    <div className="text-[#D8272D] flex space-x-[1px]">
      {[...Array(5)].map((_, i) => (
        <i
          key={i}
          className={
            i < full
              ? "fa-solid fa-star"
              : i === full && half
              ? "fa-solid fa-star-half-stroke"
              : "fa-regular fa-star"
          }
          style={{ fontSize: "10px" }}
        />
      ))}
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, sku, name, image, rating, review_count, price } = product;

  return (
    <Link
      href={`/products/${id}`}
      className="product-card group flex flex-col items-start w-full px-2"
    >
      {/* Image container with shadow and 4:3 aspect ratio */}
      <div className="product-img-wrapper relative w-full aspect-[4/3] flex items-end justify-center mb-6 pt-4">
        <div className="absolute inset-x-2 bottom-0 top-12 bg-[#F6F6F6] border border-gray-100 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] z-0 rounded-sm" />
        <img
          src={image}
          alt={name}
          className="relative z-10 w-[95%] h-[120%] object-contain origin-bottom mb-2 drop-shadow-xl"
        />
      </div>

      {/* SKU */}
      <p className="text-[10px] text-gray-500 mb-1 font-semibold uppercase tracking-wider">
        {sku}
      </p>

      {/* Product name */}
      <h3 className="text-sm font-bold uppercase leading-[1.3] group-hover:text-[#D8272D] transition-colors mb-2 min-h-[40px]">
        {name}
      </h3>

      {/* Price */}
      {price != null && (
        <p className="text-[#D8272D] font-bold text-[13px] mb-2">
          ${price.toFixed(2)}
        </p>
      )}

      {/* Star rating + review count */}
      <div className="flex items-center text-[10px] space-x-1 mt-auto">
        <StarRating rating={rating} />
        <span className="text-gray-500 font-semibold ml-1">
          {rating} ({review_count.toLocaleString()})
        </span>
      </div>
    </Link>
  );
}
