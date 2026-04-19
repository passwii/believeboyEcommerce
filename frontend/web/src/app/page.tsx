const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function getProducts() {
  try {
    const res = await fetch(`${API_BASE}/api/products`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getAccessories() {
  try {
    const res = await fetch(`${API_BASE}/api/products/accessories`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getTestimonials() {
  try {
    const res = await fetch(`${API_BASE}/api/testimonials`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getRecipes() {
  try {
    const res = await fetch(`${API_BASE}/api/recipes`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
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
        />
      ))}
    </div>
  );
}

export default async function HomePage() {
  const [products, accessories, testimonials, recipes] = await Promise.all([
    getProducts(),
    getAccessories(),
    getTestimonials(),
    getRecipes(),
  ]);

  return (
    <div className="relative">
      {/* Floating Smart Assistance */}
      <div className="fixed bottom-6 left-6 z-50 flex items-center cursor-pointer group hover:-translate-y-1 transition-transform duration-300">
        <div className="bg-[#D8272D] w-12 h-12 flex items-center justify-center text-white shadow-lg pointer-events-auto rounded-md z-10">
          <i className="fa-solid fa-wand-magic-sparkles text-xl" />
        </div>
        <div className="bg-white px-4 py-2 text-[10px] sm:text-xs font-bold text-black uppercase tracking-widest shadow-lg -ml-2 rounded-r-full pointer-events-auto border border-gray-100">
          Smart Assistance
        </div>
      </div>

      {/* Announcement Bar */}
      <div className="bg-[#EFEFEF] py-[10px] text-center text-xs font-bold text-black tracking-wide border-b border-gray-200">
        Important Grill Brush Recall Information. Check Eligibility.
      </div>

      {/* Header */}
      <header className="bg-black text-white px-6 md:px-12 py-5 flex justify-between items-center sticky top-0 z-40">
        <nav className="hidden md:flex space-x-8 text-xs font-bold tracking-widest uppercase items-center">
          <a href="#" className="header-link-hover hover:text-[#D8272D] transition-colors">Shop</a>
          <a href="#" className="header-link-hover hover:text-[#D8272D] transition-colors">Explore</a>
          <a href="#" className="header-link-hover hover:text-[#D8272D] transition-colors">Support</a>
        </nav>
        <div className="md:hidden text-xl cursor-pointer">
          <i className="fa-solid fa-bars" />
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer text-white">
          <h1 className="oregon text-[28px] tracking-[0.15em] leading-none">NICE COOKER</h1>
        </div>
        <div className="flex items-center space-x-6 text-sm">
          <div className="hidden sm:flex items-center cursor-pointer">
            <span className="font-bold text-xs uppercase tracking-wider mr-1">US</span>
            <i className="fa-solid fa-caret-down text-[10px] mt-0.5 text-gray-400" />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg"
              className="h-2.5 ml-2 border border-gray-600"
              alt="US Flag"
            />
          </div>
          <button className="hover:text-[#D8272D] transition-colors">
            <i className="fa-solid fa-magnifying-glass text-lg" />
          </button>
          <button className="hover:text-[#D8272D] transition-colors">
            <i className="fa-regular fa-user text-lg" />
          </button>
          <button className="bg-[#D8272D] text-white rounded-full w-8 h-8 flex items-center justify-center relative hover:bg-red-700 transition">
            <i className="fa-solid fa-cart-shopping text-xs" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[85vh] flex items-center justify-center bg-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=2000&q=80"
          alt="Grilling outdoors"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col items-center text-center text-white space-y-4 pt-10 px-4">
          <img
            src="https://images.unsplash.com/photo-1571127236794-81c0bbfe1ce3?w=200&q=80"
            alt="NiceCooker Flame"
            className="w-8 md:w-10 mb-4 h-auto"
          />
          <p className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-gray-100">
            Everyone&apos;s Invited
          </p>
          <h1 className="text-[50px] md:text-[80px] oregon leading-[0.9] tracking-wide mb-6 drop-shadow-lg">
            QUALITY GRILLS.
            <br />
            UNBELIEVABLE VALUE.
          </h1>
          <button className="btn-primary px-10 py-4 text-xs mt-6">
            Shop Best Sellers
          </button>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-[1536px] mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="#"
            className="relative group overflow-hidden bg-black flex items-end h-[500px] md:h-[700px] w-full block"
          >
            <img
              src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=850&q=80"
              alt="Daytona lifestyle"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="relative z-10 p-8 md:p-14 flex flex-col w-full h-full justify-center text-white">
              <img
                src="https://nicecooker.com/cdn/shop/files/Daytona_Logo.webp?v=1741024581&width=400"
                alt="Daytona Logo"
                className="w-48 md:w-72 mb-4 object-contain"
              />
              <h2 className="oregon text-3xl md:text-[50px] leading-none mb-8 tracking-wide">
                UNLEASH THE SIZZLE
              </h2>
              <button className="btn-primary px-8 py-3.5 text-[11px] w-max">
                Shop Daytona Griddles
              </button>
            </div>
          </a>

          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {[
              {
                img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=850&q=80",
                logo: "https://nicecooker.com/cdn/shop/files/Gourmet_pro_logo.svg?v=1739365624&width=400",
              },
              {
                img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=850&q=80",
                logo: "https://nicecooker.com/cdn/shop/files/Fuse_Logo_Hero.webp?v=1739554665&width=400",
              },
              {
                img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=850&q=80",
                logo: "https://nicecooker.com/cdn/shop/files/Oakford_logo.png?v=1685730110&width=400",
              },
              {
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=850&q=80",
                logo: "https://nicecooker.com/cdn/shop/files/Gas_Grills_1.png?v=1730327340&width=400",
              },
            ].map((item, i) => (
              <a
                key={i}
                href="#"
                className="relative group overflow-hidden bg-black block h-[240px] md:h-auto"
              >
                <img
                  src={item.img}
                  alt="category image"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                />
                <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <img
                    src={item.logo}
                    alt="logo"
                    className={`object-contain drop-shadow-md ${i === 1 ? "w-24 md:w-40" : "w-32 md:w-56"}`}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="max-w-[1300px] mx-auto px-4 py-16 text-center">
        <p className="text-[11px] tracking-[0.15em] uppercase text-gray-500 mb-2 font-bold">
          Popular Products
        </p>
        <h2 className="oregon text-[45px] pb-12 tracking-wide text-black leading-none">
          SEE WHAT&apos;S HOT
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 text-left">
          {products.map((p: { id: number; sku: string; name: string; image: string; rating: number; review_count: number; price?: number | null }) => (
            <a key={p.id} href="#" className="product-card group flex flex-col items-start w-full px-2">
              <div className="product-img-wrapper relative w-full aspect-[4/3] flex items-end justify-center mb-6 pt-4">
                <div className="absolute inset-x-2 bottom-0 top-12 bg-[#F6F6F6] border border-gray-100 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] z-0 rounded-sm" />
                <img
                  src={p.image}
                  alt={p.name}
                  className="relative z-10 w-[95%] h-[120%] object-contain origin-bottom mb-2 drop-shadow-xl"
                />
              </div>
              <p className="text-[10px] text-gray-500 mb-1 font-semibold uppercase tracking-wider">{p.sku}</p>
              <h3 className="text-sm font-bold uppercase leading-[1.3] group-hover:text-[#D8272D] transition-colors mb-2 min-h-[40px]">
                {p.name}
              </h3>
              {p.price && (
                <p className="text-[#D8272D] font-bold text-[13px] mb-2">${p.price.toFixed(2)}</p>
              )}
              <div className="flex items-center text-[10px] space-x-1 mt-auto">
                <StarRating rating={p.rating} />
                <span className="text-gray-500 font-semibold ml-1">
                  {p.rating} ({p.review_count.toLocaleString()})
                </span>
              </div>
            </a>
          ))}
        </div>
        <button className="btn-primary px-8 py-3.5 mt-8 text-[11px] uppercase mx-auto hidden md:inline-block">
          Shop All Grills
        </button>
      </section>

      {/* Banner */}
      <section className="relative w-full py-32 flex flex-col items-center justify-center text-center text-white bg-black">
        <img
          src="https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=800&q=80"
          alt="Find your grill"
          className="absolute inset-0 w-full h-full object-cover opacity-70 filter brightness-[0.6]"
        />
        <div className="relative z-10 p-6">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-3">Find Your Grill</p>
          <h2 className="oregon text-4xl md:text-6xl mb-8 leading-none tracking-wide">
            LET&apos;S GET YOU FIRED UP
          </h2>
          <button className="btn-primary px-10 py-3.5 text-[11px] transition">Shop All</button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#19322F] text-white py-20 px-8">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {testimonials.map((t: { quote: string; author: string }, i: number) => (
            <div key={i} className="flex flex-col items-center text-center">
              <i className="fa-solid fa-quote-left text-[#D8272D] text-[28px] mb-6" />
              <p className="uppercase text-sm leading-[1.6] tracking-wider font-semibold mb-6">{t.quote}</p>
              <span className="text-[11px] font-bold text-gray-300">— {t.author}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recipes */}
      <section className="bg-[#050505] text-white py-20 px-6">
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">Recipes</p>
          <h2 className="oregon text-[50px] mb-6 tracking-wide">BE A TASTEMAKER</h2>
          <p className="max-w-[700px] mx-auto text-[13px] text-gray-300 leading-[1.8] mb-10">
            You don&apos;t need a recipe to grill up something great, but it doesn&apos;t hurt either.
            Check out some of our favorite new grilling recipes and a few grilling tips, and when
            you&apos;re feeling good and confident, scrap it all and do your own thing. Just don&apos;t
            forget to share a plate.
          </p>
        </div>
        <div className="max-w-[1300px] mx-auto flex justify-end mb-6">
          <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-white hover:text-[#D8272D] flex items-center transition-colors">
            View All Recipes <i className="fa-solid fa-table-cells ml-2 text-sm" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-[1300px] mx-auto">
          {recipes.map((r: { category: string; title: string; image: string }, i: number) => (
            <a key={i} href="#" className="group block text-left">
              <div className="overflow-hidden aspect-square mb-4 bg-gray-900 border-b-2 border-transparent group-hover:border-[#D8272D] transition-colors">
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
              </div>
              <p className="text-[9px] font-bold text-gray-500 mb-1.5 uppercase tracking-widest leading-none">{r.category}</p>
              <h3 className="font-bold text-[13px] uppercase leading-[1.4] transition-colors group-hover:text-[#D8272D]">
                {r.title}
              </h3>
            </a>
          ))}
        </div>
      </section>

      {/* 30 Years Anniversary */}
      <section className="relative w-full py-28 md:py-36 overflow-hidden bg-[#0A0A0A]">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=2000&q=80"
          alt="BBQ celebration"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay filter grayscale"
        />
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="relative z-10 max-w-[1300px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-white">
          <div className="max-w-xl text-left">
            <h2 className="oregon text-5xl md:text-[70px] leading-[0.9] tracking-wide mb-6">
              CELEBRATING 30 YEARS OF<br />FIRE &amp; FLAVOR
            </h2>
            <p className="text-[13px] text-gray-300 leading-[1.7] mb-4">
              For three decades, we&apos;ve devoted ourselves to crafting quality outdoor cooking
              equipment that invites everyone to be the talk of their neighborhood. We could not be
              prouder of the relationships we&apos;ve made, the grills we&apos;ve built, and most of
              all, the food you&apos;ve grilled.
            </p>
            <p className="text-[13px] text-gray-300 leading-[1.7]">Here&apos;s to 30 more.</p>
          </div>
          <div className="mt-12 md:mt-0 md:pl-10">
            <img
              src="https://images.unsplash.com/photo-1585675168172-c5ca0ebd1a78?w=250&q=80"
              alt="30 Years Badge"
              className="w-48 md:w-[220px] drop-shadow-2xl opacity-90 mix-blend-lighten"
            />
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section className="bg-[#FDFDFD] max-w-[1300px] mx-auto px-4 py-20 text-center border-t border-gray-100">
        <p className="text-[11px] tracking-[0.2em] font-bold uppercase text-gray-500 mb-2">Accessories</p>
        <h2 className="oregon text-[45px] pb-12 tracking-wide text-black leading-none">
          ALL THE TOOLS YOU NEED
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 text-left">
          {accessories.map((a: { id: number; sku: string; name: string; image: string; rating: number; review_count: number; price?: number | null }) => (
            <a key={a.id} href="#" className="product-card group flex flex-col items-start w-full px-2">
              <div className="product-img-wrapper relative w-full aspect-[4/3] flex items-end justify-center mb-6 pt-4">
                <div className="absolute inset-x-2 bottom-0 top-12 bg-[#F6F6F6] border border-gray-100 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] z-0 rounded-sm group-hover:bg-[#f2f2f2] transition-colors" />
                <img
                  src={a.image}
                  alt={a.name}
                  className="relative z-10 w-[85%] h-[110%] object-contain origin-bottom mb-4 mix-blend-darken"
                />
              </div>
              <p className="text-[10px] text-gray-500 mb-1 font-semibold uppercase tracking-wider">{a.sku}</p>
              <h3 className="text-sm font-bold uppercase leading-[1.3] group-hover:text-[#D8272D] transition-colors mb-2 min-h-[40px]">
                {a.name}
              </h3>
              {a.price ? (
                <p className="font-bold text-[13px] mb-2">
                  <span className="line-through text-gray-400 font-normal mr-2">${(a.price * 1.7).toFixed(2)}</span>
                  <span className="text-[#D8272D]">${a.price.toFixed(2)}</span>
                </p>
              ) : null}
              <div className="flex items-center text-[10px] space-x-1 mt-auto">
                <StarRating rating={a.rating} />
                <span className="text-gray-500 font-semibold ml-1">{a.rating} ({a.review_count})</span>
              </div>
            </a>
          ))}
        </div>
        <button className="btn-primary px-8 py-3.5 mt-10 text-[11px] uppercase mx-auto hidden md:inline-block">
          Shop All Accessories
        </button>
      </section>

      {/* Newsletter */}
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
            <button type="submit" className="absolute right-0 top-1 text-gray-400 group-hover:text-[#D8272D] transition-colors duration-300">
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000000] text-gray-100 px-6 py-16 md:py-24 text-sm relative overflow-hidden">
        <div className="absolute right-[-10%] top-0 opacity-5 pointer-events-none hidden md:block">
          <img
            src="https://nicecooker.com/cdn/shop/t/56/assets/nx-wattermark.svg?v=101662061109117754201718717752"
            alt=""
            className="h-[600px]"
          />
        </div>
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <h2 className="oregon text-3xl text-white mb-6 tracking-widest">NICE COOKER</h2>
            <ul className="space-y-4 font-bold text-[11px] tracking-widest uppercase">
              {["About", "Careers", "Press", "Sustainability", "Warranty"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-[#D8272D] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          {[
            { title: "Shop", links: ["Gas Grills", "Griddles", "Pellet Smokers", "Accessories", "Parts"] },
            { title: "Support", links: ["Contact Us", "FAQs", "Manuals & Registration", "Recall Info", "Warranty Claims"] },
            { title: "Community", links: ["Recipes", "Gift Cards", "Financing", "Dealer Locator", "Blog"] },
          ].map((col, i) => (
            <div key={i}>
              <h3 className="font-bold text-[11px] tracking-widest uppercase mb-6">{col.title}</h3>
              <ul className="space-y-3 text-[12px] text-gray-400">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="hover:text-[#D8272D] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-[1300px] mx-auto mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 relative z-10">
          <p>© 2026 NiceCooker. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
              <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
