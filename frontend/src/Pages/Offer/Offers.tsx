import { Link } from "react-router-dom";
import { FaHeart, FaChevronRight, FaChevronDown } from "react-icons/fa6";
import { IoTimerOutline } from "react-icons/io5";
import { useState } from "react";

const flashArchiveFilters = [
  { id: 1, label: "All Items" },
  { id: 2, label: "Apparel" },
  { id: 3, label: "Objects" },
  { id: 4, label: "Jewelry" },
];

const flashArchiveTicker = [
  "Just Purchased: Minimalist Ceramic Set in Lahore",
  "12 Users currently viewing the Archive Trench",
  "Limited Stock: Archival Wool Blazer (Only 2 Left)",
  "High Demand in Karachi: Artisan Leather Loafers",
];

const flashArchiveProducts = [
  {
    id: 1,
    title: "Archival Merino Trench",
    category: "Apparel",
    price: "PKR 42,500",
    oldPrice: "PKR 71,000",
    discount: "40% OFF",
    stockNote: "Only 3 units remaining in vault",
    stockPercent: "85%",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCu3dBa0gujpTBbU4NjFpsJv5-Ras5bYkcr7pieq2Nfq9gtY2HLMwr7cO2xFLl5AVD8vp59gqEnxouw6ZhbRLy7PNT5rg0kmYV2HLUJaTnZKrj_JO2nX6-jFuaes0zvvcK5NK0if2vyPr6wfG_tFa6eWhP9EX4IrgvwuGnf83i4xvvOaq7snj1aXSoP5mGvzcsYkESJ07nFxEvui1uv8juxLzO1cKrNKPlJFZpor7diivIf68NtOlnr-Hr2cshibzKtbDdYpY1zo8",
    isFeature: true,
    endingSoon: true,
  },
  {
    id: 2,
    title: "Brass Monolith Incense",
    category: "Objects",
    price: "PKR 12,800",
    oldPrice: "PKR 17,000",
    discount: "25% OFF",
    stockLabel: "High Demand",
    stockLeft: "7 Left",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDaA7peh2XPtmWPMIweuMfZKJQSV9Twlb0v74WotjfxJ5PQQMg-isOC9dr8vc-xhMqAYOfq7L2u2D8RhCyCa1zHnOdqBSEwy_RcN5dKwxs-o2l_JtnVRm9BhAt9xm8oD3rHHIc-OtTo4Dyq4hTkpSbEsMg5VECpZsqf3QTMQS9wDuLjkIIXIswwbOHE-_8DL8koCoh-xrmMtC9JfvPFBt1H7y1F7VpRTpU8YMa2N-M1kaZxQFjhy-SBzPtG-8r0ofRa4d_nqJeWhk4",
  },
  {
    id: 3,
    title: "Obsidian Chelsea Boots",
    category: "Footwear",
    price: "PKR 28,500",
    oldPrice: "PKR 40,000",
    discount: "30% OFF",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3e8cF6tStQyQXXleJYfeZp-qazePpiKuSXUJ8FE_uDimPf-nWx-7NcBNWTM8rI_KWn8j8UCufDTZsRZQcWOowpOMAr5hT_p0ECZv2hyRjcj3xyqzA-UquZPW8F-Tv_5K0AWE8s2DmAwIfair6LZtLD6dqRehFeMOmq3a8zabnpj5v6SGBNvaPoOIXMuBEo4DSXID1CC0LtoWIiQxH7vVgd1U0ZczSSbGYvJ2ACSCRD3xiNLEOth-DVDS16_MiA6Fk0iLFUPukiBE",
  },
  {
    id: 4,
    title: "Vessel No. 12 (White)",
    category: "Ceramics",
    price: "PKR 9,500",
    oldPrice: "PKR 19,000",
    discount: "50% OFF",
    stockLabel: "Sold Out Soon",
    stockLeft: "1 Left",
    fastCheckout: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCASJR05KAzvX2HyF1idDxgEU9uJXt0cF5H_IPSk09O4BGB-jMrNF2Cs9BC2l-r-yNKJojxaSh2Ujx_-rUbWOuYQpkIGewbUmtiqq0qKGvnT81VGqnO3M8mOqZ_jpl3cF9lnj5xsXnzHvlT_WZiOPck1YPhjatqRasRQNK6xa9JwIZYe-nMtrkzbzNZZ9uni_KEfYgq03vrZz0Cm4026Q7yXhMUb38z0ZPLhgNZBh9EVQFkhyfEdeCd9MATEN9Id9ShdR73Vcsq3P8",
  },
  {
    id: 5,
    title: "Chronos Slate II",
    category: "Timepieces",
    price: "PKR 82,000",
    oldPrice: "PKR 96,500",
    discount: "15% OFF",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDenYt0LMSO9O8TH7vm94espkCBWyu6t4gbyPMR1R0O3AG4hF3RaMVgYBraVRHAPqHybVBGYa588ktHGCYaT50sFyjyYIhs0nzgQlQSLhUEpReO7jJMBC7X_rwO2mJZK8PXYojlCHTOy6lKzfUpmTQaGzB7dYByy7-ITitYWoPQvEP6pvLH9Gc3fmd9qZd3OTFiTb9yaRSpRZNL-rOKiMhOkOrpHGLlLGoI_6hOQvHO1DwfUFrALKGFiNToiGzr47ocTuDHkXYbbn0",
  },
  {
    id: 6,
    title: "Woven Cane Lounge Chair",
    category: "Objects",
    price: "PKR 54,000",
    oldPrice: "PKR 72,000",
    discount: "25% OFF",
    stockLabel: "High Demand",
    stockLeft: "4 Left",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Sable Leather Crossbody",
    category: "Apparel",
    price: "PKR 19,900",
    oldPrice: "PKR 28,000",
    discount: "30% OFF",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Hand Blown Amber Vase",
    category: "Ceramics",
    price: "PKR 15,200",
    oldPrice: "PKR 22,000",
    discount: "30% OFF",
    stockLabel: "Sold Out Soon",
    stockLeft: "2 Left",
    fastCheckout: true,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Signet Onyx Ring",
    category: "Jewelry",
    price: "PKR 11,500",
    oldPrice: "PKR 16,500",
    discount: "30% OFF",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
  },
];

const INITIAL_VISIBLE_COUNT = 5;
const LOAD_MORE_STEP = 3;

const Offers = () => {
  const [activeFilter, setActiveFilter] = useState("All Items");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const visibleProducts = flashArchiveProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < flashArchiveProducts.length;

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen">
      {/* Urgency Ticker Start */}
      <div className="bg-(--primary) text-(--secondary-text) py-2 overflow-hidden whitespace-nowrap border-y border-white/10">
        <div className="flex animate-marquee">
          {flashArchiveTicker.map((item) => {
            return (
              <span
                key={item}
                className="mx-4 text-xs tracking-wider uppercase font-medium"
              >
                • {item}
              </span>
            );
          })}
        </div>
      </div>
      {/* Urgency Ticker End */}

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-12 pb-24">
        {/* Hero Section Start */}
        <header className="flex flex-col md:flex-row items-start md:items-baseline justify-between mb-10 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-[56px] leading-tight font-display font-extrabold tracking-[-0.02em] text-on-surface mb-4 md:mb-6">
              Flash Archive: <br />
              Limited Time Acquisitions
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-lg">
              A curated selection of our most coveted pieces, available for a
              fleeting moment. Once the timer expires, these archival prices
              return to the vault.
            </p>
          </div>

          {/* Global Countdown */}
          <div className="bg-surface-container-low p-6 md:p-8 rounded-xl outline outline-outline-variant/20 flex flex-col items-center justify-center w-full md:w-auto md:min-w-[320px] shadow-[0px_4px_24px_rgba(26,28,27,0.04)]">
            <span className="text-xs tracking-widest uppercase text-(--theme-text) font-bold mb-4">
              The Vault Closes In
            </span>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-display font-black text-primary tabular-nums">
                  14
                </span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Hrs
                </span>
              </div>
              <span className="text-2xl text-primary/30">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-display font-black text-primary tabular-nums">
                  42
                </span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Min
                </span>
              </div>
              <span className="text-2xl text-primary/30">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-display font-black text-primary tabular-nums">
                  18
                </span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Sec
                </span>
              </div>
            </div>
          </div>
        </header>
        {/* Hero Section End */}

        {/* Filters & Sorting Start */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-12 py-6 border-b border-(--primary)/30 gap-6">
          <div className="flex gap-3 md:gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {flashArchiveFilters.map((filter) => {
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.label)}
                  className={`${activeFilter === filter.label ? "bg-(--primary) text-(--secondary-text) px-5 md:px-6 py-2 rounded-full text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-transform active:scale-95" : "bg-gray-300 text-on-surface-variant px-5 md:px-6 py-2 rounded-full text-xs uppercase tracking-wider font-medium whitespace-nowrap hover:bg-outline-variant/30 transition-all duration-300 cursor-pointer hover:bg-(--primary) hover:text-(--secondary-text)"}`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
        {/* Filters & Sorting End */}

        {/* Product Grid Start */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {visibleProducts.map((product) => {
            return product.isFeature ? (
              <div
                key={product.id}
                className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-[0px_4px_24px_rgba(26,28,27,0.04)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="aspect-4/3 sm:aspect-video w-full relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={product.image}
                    alt={product.title}
                  />
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-col gap-2">
                    <span className="bg-(--primary) text-(--secondary-text) text-[10px] px-3 py-1 rounded-full uppercase tracking-[0.15em] font-black">
                      {product.discount}
                    </span>
                    {product.endingSoon ? (
                      <span className="bg-white/90 backdrop-blur-md text-(--theme-text) text-[10px] px-3 py-1 rounded-full uppercase tracking-[0.15em] font-black outline outline-outline-variant/20 flex items-center gap-1">
                        <IoTimerOutline className="text-xs" />
                        Ending Soon
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* On mobile this sits below the image in normal flow. From md up it overlays the bottom of the image. */}
                <div className="static md:absolute md:bottom-6 lg:bottom-50 md:left-6 md:right-6 p-4 md:p-0 flex flex-col sm:flex-row lg:flex-row justify-between items-stretch sm:items-end md:items-end gap-4">
                  <div className="bg-white/95 md:bg-white/90 backdrop-blur-md p-5 md:p-6 rounded-lg outline outline-outline-variant/20 w-full sm:max-w-xs md:max-w-xs">
                    <h3 className="text-lg md:text-xl font-display font-bold text-on-surface mb-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-(--theme-text) font-bold text-lg">
                        {product.price}
                      </span>
                      <span className="text-on-surface-variant line-through text-sm opacity-50 font-medium">
                        {product.oldPrice}
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-high h-1 rounded-full mb-2">
                      <div
                        className="bg-primary h-full rounded-full"
                        style={{ width: product.stockPercent }}
                      ></div>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-(--theme-text) font-bold">
                      {product.stockNote}
                    </p>
                  </div>
                  <button className="bg-(--primary) text-(--secondary-text) h-14 px-8 rounded-lg font-bold hover:bg-primary-container shadow-lg shadow-primary/20 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-all hover:scale-105 duration-600 w-full sm:w-auto">
                    Acquire Now
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            ) : (
              <div
                key={product.id}
                className="col-span-1 sm:col-span-1 md:col-span-4 group bg-surface-container-lowest rounded-xl shadow-[0px_4px_24px_rgba(26,28,27,0.04)] overflow-hidden flex flex-col h-full transition-all duration-500 hover:-translate-y-1"
              >
                <div className="aspect-square w-full relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={product.image}
                    alt={product.title}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-(--primary) text-(--secondary-text) text-[10px] px-3 py-1 rounded-full uppercase tracking-[0.15em] font-black">
                      {product.discount}
                    </span>
                  </div>
                  <button className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/80 backdrop-blur-sm outline outline-outline-variant/20 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <FaHeart />
                  </button>
                </div>
                <div className="p-5 md:p-6 grow flex flex-col">
                  <span className="text-xs text-on-surface-variant/60 uppercase tracking-widest mb-2 font-medium">
                    {product.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-display font-bold text-on-surface mb-2">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-(--theme-text) font-bold">
                      {product.price}
                    </span>
                    <span className="text-on-surface-variant line-through text-xs opacity-50">
                      {product.oldPrice}
                    </span>
                  </div>
                  <div className="mt-auto">
                    {product.stockLabel ? (
                      <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold mb-2">
                        <span
                          className={
                            product.stockLabel === "Sold Out Soon"
                              ? "text-error"
                              : "text-(--theme-text)"
                          }
                        >
                          {product.stockLabel}
                        </span>
                        <span className="text-(--theme-text)">
                          {product.stockLeft}
                        </span>
                      </div>
                    ) : null}
                    {product.fastCheckout ? (
                      <button className="w-full py-4 rounded-lg bg-(--primary) text-(--secondary-text) cursor-pointer font-bold hover:bg-white hover:text-(--theme-text) transition-all duration-200 hover:outline-1 hover:outline-(--primary)/20">
                        Fast Checkout
                      </button>
                    ) : (
                      <Link
                        to="/shop/2"
                        className="block text-center w-full py-4 rounded-l outline-1 outline-(--primary)/20 text-(--theme-text) font-bold hover:bg-(--primary) hover:text-(--secondary-text) transition-all duration-200 rounded-lg"
                      >
                        View Detail
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Product Grid End */}

        {/* Load More Start */}
        {hasMoreProducts ? (
          <div className="mt-16 md:mt-20 flex flex-col items-center">
            <button
              onClick={() => setVisibleCount(visibleCount + LOAD_MORE_STEP)}
              className="group flex flex-col items-center gap-4 transition-transform active:scale-95 cursor-pointer"
            >
              <span className="text-xs uppercase tracking-[0.2em] font-black text-on-surface-variant">
                Reveal More Acquisitions
              </span>
              <div className="h-12 w-12 rounded-full border border-primary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                <FaChevronDown />
              </div>
            </button>
          </div>
        ) : null}
        {/* Load More End */}
      </main>
    </div>
  );
};

export default Offers;