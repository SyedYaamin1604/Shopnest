import { useMemo, useState } from "react";
import { FaStar } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Precision Series Minimalist White Watch with Leather Strap",
    brand: "Nordic Timepieces",
    price: 12500,
    originalPrice: 15000,
    discount: 15,
    rating: 4,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    badge: "Sale",
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Over-Ear Active Noise Cancelling Headphones - Onyx Black",
    brand: "Sonic Audio",
    price: 28900,
    rating: 5,
    reviews: 86,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    badge: "New In",
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "UltraLight Mesh Breathable Running Shoes - Crimson Rush",
    brand: "Aero Sports",
    price: 8400,
    originalPrice: 10500,
    discount: 20,
    rating: 4,
    reviews: 212,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    category: "Fashion",
    inStock: true,
  },
  {
    id: 4,
    name: "Tab-Z Pro 11-inch with Retina Display and Pencil Support",
    brand: "Zenith Tech",
    price: 145000,
    rating: 5,
    reviews: 345,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: 5,
    name: "Hand-Thrown Textured Ceramic Mug Set - Terracotta & Sage",
    brand: "Heritage Home",
    price: 4800,
    rating: 4,
    reviews: 42,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop",
    badge: "Limited",
    category: "Home & Decor",
    inStock: true,
  },
  {
    id: 6,
    name: "Infinity XPS 15 - 12th Gen Intel i7, 32GB RAM, 1TB SSD",
    brand: "ProConnect",
    price: 345000,
    originalPrice: 380000,
    discount: 10,
    rating: 5,
    reviews: 19,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    category: "Electronics",
    inStock: true,
  },
  {
    id: 7,
    name: "Radiance Glow Vitamin C Brightening Face Serum 30ml",
    brand: "Luminskin",
    price: 6400,
    originalPrice: 8000,
    discount: 20,
    rating: 4,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop",
    category: "Beauty",
    inStock: true,
  },
  {
    id: 8,
    name: "Alpine Rugged Waterproof Hiking Boots - Unisex",
    brand: "Trailboss",
    price: 11200,
    originalPrice: 15000,
    discount: 25,
    rating: 4,
    reviews: 167,
    image:
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&h=300&fit=crop",
    badge: "Sale",
    category: "Fashion",
    inStock: true,
  },
  {
    id: 9,
    name: "Studio Pro Condenser Microphone with Pop Filter Stand",
    brand: "Audiocore",
    price: 28000,
    rating: 4,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=300&fit=crop",
    category: "Electronics",
    inStock: false,
  },
  {
    id: 10,
    name: "Tortoise Shell Acetate Oversized UV400 Sunglasses",
    brand: "Shadehaus",
    price: 6500,
    originalPrice: 9000,
    discount: 27,
    rating: 3,
    reviews: 44,
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
    category: "Fashion",
    inStock: true,
  },
  {
    id: 11,
    name: "Gold-Rim Ceramic Dinner Set - 12 Piece Collection",
    brand: "Ceramiq",
    price: 12000,
    rating: 4,
    reviews: 61,
    image:
      "https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=400&h=300&fit=crop",
    category: "Home & Decor",
    inStock: true,
  },
  {
    id: 12,
    name: "Cloud Runner X10 Lightweight Daily Trainer Sneakers",
    brand: "Runtec",
    price: 18900,
    originalPrice: 24000,
    discount: 21,
    rating: 5,
    reviews: 203,
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop",
    badge: "New In",
    category: "Fashion",
    inStock: true,
  },
];

const Categories = ["Electronics", "Fashion", "Home & Decor", "Beauty"];
const Color = ["#1F2937", "#4F46E5", "#10B981", "#F472B6", "#F59E0B"];
const Sizes = ["XS", "S", "M", "L", "XL"];
const sortOptions = [
  "Relevance",
  "Price: Low to High",
  "Price: High to Low",
  "Newest First",
];
const PER_PAGE = 6;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`w-4 h-4 ${s <= rating ? "text-amber-400" : "text-gray-200"}`}
        >
          <FaStar />
        </span>
      ))}
    </div>
  );
}

const Shop = () => {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minPrice, setMinPrice] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [inStockOnly, _setInStockOnly] = useState(true);
  const [sort, setSort] = useState("Relevance");
  // const [wishlisted, setWishlisted] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  console.log(selectedCategories);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
    setPage(1);
  };

  // const toggleWishlist = (id: number) =>
  //   setWishlisted((prev) =>
  //     prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
  //   );

  const clearAll = () => {
    (setSearch(""),
      setSelectedCategories([]),
      setSelectedSize(""),
      setPage(1),
      setSelectedColor(""),
      setMaxPrice(50000));
  };

  const activeFilter = [
    ...selectedCategories,
    ...(selectedSize ? [`Size: ${selectedSize}`] : []),
  ];

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (selectedCategories.length && !selectedCategories.includes(p.category))
        return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
    if (sort === "Price: Low to High")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "Top Rated")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, selectedCategories, maxPrice, inStockOnly, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="min-h-screen bg-(--secondary)">
      {/* Announcement Bar */}
      <div className="bg-(--primary) text-(--secondary-text) py-2 text-center text-xs tracking-widest font-medium">
        FREE EXPEDITED SHIPPING ON ORDERS OVER PKR 5,000 | SHOP NOW
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-6 pt-8 pb-20">
        {/* Page Title */}
        <div className="flex items-baseline gap-3 mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-(--primary)">
            All Products
          </h1>
          <span className="text-gray-400 text-base md:text-lg">
            1,248 results
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/*  SIDEBAR */}
          <section className="w-full lg:w-65 lg:shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 p-5 lg:p-0 lg:bg-transparent lg:border-none lg:rounded-none space-y-7">
              {/* Search */}
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-(--primary) mb-3">
                  Search Within
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Product name or keyword..."
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-(--primary) focus:border-(--primary) pr-9"
                  />
                  <span className="absolute right-3 top-3 text-gray-400 text-sm">
                    🔍
                  </span>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-(--primary) mb-3">
                  Categories
                </h3>
                <div className="space-y-2.5">
                  {Categories.map((cat) => {
                    const count = products.filter(
                      (p) => p.category === cat,
                    ).length;
                    return (
                      <label
                        key={cat}
                        className="flex items-center gap-3 text-sm cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-gray-300 text-(--primary) focus:ring-(--primary) w-4 h-4"
                        />
                        <span className="text-gray-600 group-hover:text-(--primary) transition-colors">
                          {cat} ({count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-(--primary) mb-3">
                  Price Range
                </h3>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={1000}
                  value={maxPrice}
                  onChange={(e) => {
                    const value = +e.target.value;
                    if (value >= minPrice) {
                      setMaxPrice(value);
                      setPage(1);
                    }
                  }}
                  className="w-full accent-(--primary) border-none"
                />
                {/* Minimum Price Input */}
                <div className="flex items-center justify-between gap-3 mt-2">
                  <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-500 gap-1 focus-within:border-gray-400">
                    <span className="text-gray-400">PKR</span>
                    <input
                      type="text"
                      value={minPrice}
                      onChange={(e) => {
                        setMinPrice(Number(+e.target.value));
                        setPage(1);
                      }}
                      className="w-full bg-transparent outline-none text-gray-700"
                      placeholder="Min"
                    />
                  </div>
                  {/* Maximum Price Input */}
                  <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-500 gap-1 focus-within:border-gray-400">
                    <span className="text-gray-400">PKR</span>
                    <input
                      type="text"
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(Number(+e.target.value));
                        setPage(1);
                      }}
                      className="w-full bg-transparent outline-none text-gray-700"
                    />
                  </div>
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-(--primary) mb-3">
                  Colors
                </h3>
                <div className="flex flex-wrap gap-3">
                  {Color.map((color) => (
                    <button
                      key={color}
                      onClick={() =>
                        setSelectedColor(selectedColor === color ? "" : color)
                      }
                      style={{ backgroundColor: color }}
                      className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${selectedColor === color ? "border-(--primary) scale-110 ring-2 ring-offset-1 ring-(--primary)" : "border-transparent"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-(--primary) mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {Sizes.map((size, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? "bg-(--primary) text-white border-(--primary)"
                          : "border-gray-200 text-gray-500 hover:border-(--primary)"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* MAIN CONTENT */}
          <section className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-gray-200">
              {/* Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
                  Filters:
                </span>
                {activeFilter.map((active, index) => {
                  return (
                    <span
                      key={index}
                      className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600"
                    >
                      {active}{" "}
                      <button
                        onClick={() =>
                          active.startsWith("Size")
                            ? setSelectedSize("")
                            : toggleCategory(active)
                        }
                        className="text-gray-400 ml-0.5"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
                {activeFilter.length > 0 && (
                  <button
                    onClick={() => {
                      clearAll();
                    }}
                    className="text-xs text-(--primary) font-bold hover:underline ml-1"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {/* Sort */}
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400">Sort by:</span>
                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                    className="bg-transparent border-none text-(--primary) font-bold focus:ring-0 cursor-pointer text-sm"
                  >
                    {sortOptions.map((opt) => {
                      return (
                        <option
                          key={opt}
                          onClick={() => {
                            setSort(opt);
                          }}
                        >
                          {opt}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
                  <button className="text-(--primary)">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button className="text-gray-300">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {paginated.map((p) => (
                <div key={p.id} className="group cursor-pointer">
                  {/* Image */}
                  <div className="relative aspect-4/3 rounded-xl overflow-hidden mb-4 bg-gray-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Badge */}
                    {p.badge && (
                      <div className="absolute top-3 left-3">
                        <span className="bg-(--primary) text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                          {p.badge}
                        </span>
                      </div>
                    )}

                    {/* Wishlist {Redux Toolkit} */}
                    <button className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-500 hover:text-(--primary) transition-colors">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>

                    {/* Add to Cart — slides up on hover {Param} */}
                    <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <button className="w-full bg-(--primary) text-white py-2.5 rounded-lg font-bold text-sm shadow-lg hover:bg-indigo-700 transition-colors">
                        Product Detail
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400">
                      {p.brand}
                    </p>
                    <h3 className="text-sm font-medium leading-snug line-clamp-2 text-gray-800 group-hover:text-(--primary) transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1.5 py-0.5">
                      <Stars rating={p.rating} />
                      <span className="text-[12px] text-gray-400 font-medium">
                        ({p.reviews})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base font-bold text-(--primary)">
                        PKR {p.price.toLocaleString()}
                      </span>
                      {p.originalPrice && (
                        <>
                          <span className="text-sm text-gray-400 line-through">
                            PKR {p.originalPrice.toLocaleString()}
                          </span>
                          <span className="text-xs font-bold text-green-600">
                            {p.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-3">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex items-center gap-1 px-5 py-2 border border-gray-200 rounded-lg text-sm font-bold text-(--primary) hover:bg-gray-50 disabled:opacity-30 transition-colors"
                >
                  ‹ Previous
                </button>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (n) => (
                      <button
                        key={n}
                        onClick={() => setPage(n)}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                          page === n
                            ? "bg-(--primary) text-white shadow-sm"
                            : "border border-gray-200 text-gray-500 hover:border-(--primary) hover:text-(--primary)"
                        }`}
                      >
                        {n}
                      </button>
                    ),
                  )}
                </div>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="flex items-center gap-1 px-5 py-2 border border-gray-200 rounded-lg text-sm font-bold text-(--primary) hover:bg-gray-50 disabled:opacity-30 transition-colors"
                >
                  Next ›
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Shop;
