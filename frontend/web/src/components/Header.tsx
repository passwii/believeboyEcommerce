"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Explore", href: "/explore" },
  { label: "Support", href: "/support" },
];

const US_FLAG =
  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <>
      <header className="bg-black text-white px-6 md:px-12 py-5 flex justify-between items-center sticky top-0 z-40">
        {/* Left: Mobile hamburger + Desktop nav */}
        <div className="flex items-center space-x-8">
          {/* Mobile hamburger — visible only on small screens */}
          <button
            className="md:hidden text-xl hover:text-[#D8272D] transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <i className="fa-solid fa-bars" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-8 text-xs font-bold tracking-widest uppercase items-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="header-link-hover hover:text-[#D8272D] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Logo */}
        <Link href="/">
          <h1 className="oregon text-[28px] tracking-[0.15em] leading-none cursor-pointer">
            NICE COOKER
          </h1>
        </Link>

        {/* Right: Country selector, search, user, cart */}
        <div className="flex items-center space-x-6 text-sm">
          {/* Country selector */}
          <button className="hidden sm:flex items-center hover:text-[#D8272D] transition-colors cursor-pointer">
            <span className="font-bold text-xs uppercase tracking-wider mr-1">US</span>
            <i className="fa-solid fa-caret-down text-[10px] mt-0.5 text-gray-400" />
            <img
              src={US_FLAG}
              className="h-2.5 ml-2 border border-gray-600"
              alt="US flag"
            />
          </button>

          {/* Search */}
          <button className="hover:text-[#D8272D] transition-colors" aria-label="Search">
            <i className="fa-solid fa-magnifying-glass text-lg" />
          </button>

          {/* User */}
          <button className="hover:text-[#D8272D] transition-colors" aria-label="Account">
            <i className="fa-regular fa-user text-lg" />
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            className="bg-[#D8272D] text-white rounded-full w-8 h-8 flex items-center justify-center relative hover:bg-red-700 transition-colors"
            aria-label="Cart"
          >
            <i className="fa-solid fa-cart-shopping text-xs" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black text-white px-6 py-6 space-y-4 sticky top-[72px] z-30">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-xs font-bold tracking-widest uppercase hover:text-[#D8272D] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
