import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

interface AccessoryProduct {
  id: number;
  sku: string;
  name: string;
  image: string;
  price: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<
    { id: number; sku: string; name: string; image: string; price: number; quantity: number }[]
  >([]);
  const [accessories, setAccessories] = useState<AccessoryProduct[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("nicecooker-cart");
      if (stored) setCartItems(JSON.parse(stored));
    } catch {
      // ignore
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/products/accessories`)
      .then((r) => r.json())
      .then((data) => setAccessories(data.slice(0, 4)))
      .catch(() => {});
  }, []);

  const updateLocalCart = (updated: typeof cartItems) => {
    setCartItems(updated);
    localStorage.setItem("nicecooker-cart", JSON.stringify(updated));
  };

  const increment = (id: number) => {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateLocalCart(updated);
  };

  const decrement = (id: number, qty: number) => {
    if (qty <= 1) return;
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    );
    updateLocalCart(updated);
  };

  const removeItem = (id: number) => {
    const updated = cartItems.filter((item) => item.id !== id);
    updateLocalCart(updated);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 99 ? 0 : subtotal > 0 ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    alert("Checkout coming soon!");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)} />

      {/* Page Header */}
      <div className="bg-black py-14 px-6 text-center">
        <h1 className="oregon text-white text-[44px] tracking-[0.15em] leading-none">YOUR CART</h1>
      </div>

      {/* Cart Content */}
      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="text-[60px] mb-6">🍖</div>
          <h2 className="oregon text-[32px] mb-4 tracking-wide">YOUR CART IS EMPTY</h2>
          <p className="text-gray-500 text-sm mb-8 max-w-sm">
            Looks like you haven&apos;t added anything to your cart yet. Let&apos;s find you something great to grill.
          </p>
          <Link
            href="/shop"
            className="btn-primary px-10 py-4 text-xs uppercase tracking-widest inline-block"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex-1 max-w-[1300px] mx-auto w-full px-4 md:px-8 py-10">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Cart Items */}
            <div className="flex-1">
              <div className="border-b border-gray-200 pb-4 mb-6 hidden md:grid md:grid-cols-[1fr_auto_auto_auto_auto] gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                <span>Product</span>
                <span className="text-right">Price</span>
                <span className="text-center w-28">Quantity</span>
                <span className="text-right w-20">Total</span>
                <span className="w-8"></span>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-gray-100 py-6 grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto_32px] gap-4 items-center"
                >
                  {/* Product */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-[90px] h-[90px] bg-[#F6F6F6] border border-gray-100 flex items-center justify-center shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain p-2"
                        sizes="90px"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                        {item.sku}
                      </p>
                      <h3 className="font-bold text-sm uppercase leading-tight">{item.name}</h3>
                      <p className="text-[#D8272D] font-bold text-[13px] mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Unit Price */}
                  <div className="hidden md:block text-right">
                    <span className="font-bold text-[13px]">${item.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decrement(item.id, item.quantity)}
                      className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D8272D] hover:text-[#D8272D] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <i className="fa-solid fa-minus text-[10px]" />
                    </button>
                    <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D8272D] hover:text-[#D8272D] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <i className="fa-solid fa-plus text-[10px]" />
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="hidden md:block text-right w-20">
                    <span className="font-bold text-[13px]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  {/* Remove */}
                  <div className="hidden md:flex items-center justify-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#D8272D] transition-colors"
                      aria-label="Remove item"
                    >
                      <i className="fa-solid fa-trash text-sm" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:w-[360px] shrink-0">
              <div className="bg-[#F8F8F8] border border-gray-200 p-6">
                <h2 className="oregon text-[18px] tracking-wide mb-6 pb-4 border-b border-gray-200">
                  ORDER SUMMARY
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Shipping</span>
                    <span className="font-bold">
                      {shipping === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {subtotal < 99 && subtotal > 0 && (
                    <p className="text-[11px] text-gray-400">
                      Add ${(99 - subtotal).toFixed(2)} more for FREE shipping
                    </p>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Tax (8%)</span>
                    <span className="font-bold">${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
                  <span className="oregon text-[15px] tracking-wide">Order Total</span>
                  <span className="font-bold text-[18px]">${total.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="btn-primary w-full py-4 text-[11px] uppercase tracking-widest mt-6"
                >
                  Proceed to Checkout
                </button>

                <Link
                  href="/shop"
                  className="block text-center text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-[#D8272D] transition-colors mt-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* You Might Also Like */}
          {accessories.length > 0 && (
            <div className="mt-20 pt-10 border-t border-gray-200">
              <h2 className="oregon text-[28px] text-center tracking-wide mb-10">
                YOU MIGHT ALSO LIKE
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {accessories.map((a) => (
                  <Link
                    key={a.id}
                    href="#"
                    className="group block text-left border border-gray-100 hover:border-gray-300 transition-colors"
                  >
                    <div className="relative w-full aspect-square bg-[#F6F6F6] overflow-hidden">
                      <Image
                        src={a.image}
                        alt={a.name}
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                        {a.sku}
                      </p>
                      <h3 className="text-xs font-bold uppercase leading-tight group-hover:text-[#D8272D] transition-colors">
                        {a.name}
                      </h3>
                      <p className="text-[#D8272D] font-bold text-[13px] mt-1">
                        ${a.price.toFixed(2)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
