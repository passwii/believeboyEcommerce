"use client";

import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "NICE COOKER",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Warranty", href: "#" },
    ],
  },
  {
    heading: "Shop",
    links: [
      { label: "Gas Grills", href: "/shop" },
      { label: "Griddles", href: "/shop" },
      { label: "Pellet Smokers", href: "/shop" },
      { label: "Accessories", href: "/shop" },
      { label: "Parts", href: "/shop" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact Us", href: "/support" },
      { label: "FAQs", href: "/support" },
      { label: "Manuals & Registration", href: "/support" },
      { label: "Recall Info", href: "#" },
      { label: "Warranty Claims", href: "/support" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Recipes", href: "/recipes" },
      { label: "Gift Cards", href: "#" },
      { label: "Financing", href: "#" },
      { label: "Dealer Locator", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <>
      {/* Newsletter section */}
      <section className="bg-[#1B322E] py-16 px-6 text-white border-b border-gray-800">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D8272D] mb-3">
              Join The NiceCooker Community
            </p>
            <h2 className="oregon text-3xl md:text-[38px] leading-[1.1] tracking-wide">
              A GATHERING GROUND FOR GOOD STORIES &amp; BETTER FOOD
            </h2>
          </div>
          <form
            className="w-full md:w-[45%] relative border-b border-gray-500 pb-2 flex group"
            onSubmit={(e) => e.preventDefault()}
          >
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

      {/* Footer columns */}
      <footer className="bg-[#000000] text-gray-100 px-6 py-16 md:py-24 text-sm relative overflow-hidden">
        {/* Decorative watermark */}
        <div className="absolute right-[-10%] top-0 opacity-5 pointer-events-none hidden md:block select-none" aria-hidden="true">
          <div className="oregon text-[180px] xl:text-[240px] text-white leading-none tracking-widest">
            NICE COOKER
          </div>
        </div>

        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-12 relative z-10">
          {FOOTER_COLUMNS.map((col, i) => (
            <div
              key={col.heading}
              className={i === 0 ? "col-span-1 md:col-span-2" : undefined}
            >
              <h3 className="oregon text-2xl text-white mb-6 tracking-widest">
                {col.heading}
              </h3>
              {i === 0 ? (
                <ul className="space-y-4 font-bold text-[11px] tracking-widest uppercase">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="hover:text-[#D8272D] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <h4 className="font-bold text-[11px] tracking-widest uppercase mb-6">
                    {col.heading}
                  </h4>
                  <ul className="space-y-3 text-[12px] text-gray-400">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="hover:text-[#D8272D] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom row: social icons + copyright */}
        <div className="max-w-[1300px] mx-auto mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          {/* Social icons */}
          <div className="flex items-center space-x-5 text-gray-400">
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f text-base" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
              <i className="fa-brands fa-instagram text-base" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="YouTube">
              <i className="fa-brands fa-youtube text-base" />
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter text-base" />
            </a>
          </div>

          {/* Copyright + legal links */}
          <div className="flex flex-col md:flex-row items-center text-[11px] text-gray-500 gap-2 md:gap-0">
            <p>© 2026 NiceCooker. All rights reserved.</p>
            <div className="flex space-x-6 md:ml-6">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Accessibility", href: "#" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
