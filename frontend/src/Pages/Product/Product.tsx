import { useState, useEffect } from "react";
import {
  FaHeart,
  FaBagShopping,
  FaStar,
  FaStarHalf,
  FaCircleCheck,
  FaTruckFast,
  FaRotateLeft,
  FaBolt,
  FaMinus,
  FaPlus,
  FaCartShopping,
} from "react-icons/fa6";

const thumbnails = [
  {
    id: 1,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZmWxw_iFdd4FjH2qyzgZ1DMpOJoH8aqh3BmZI1_8CHVchF-yYfQXoVq5GKtqmQLUEHzF1q7ZZQGCG84lvg0hVyw7OSCu8dxamLCJBI4tOoVbdtDpULq1dMwnhDP8d734vOBL71s9pVdX0AXhqPlNJS9cVlTLrAjmIkHFs08dJbvhtVUqkUynX6iKnAyV1HUpfXRXuaSTN3oOkPPwUvsOBC_6NAypmIBkkVmZaKSkTXipz1THtXxS3tjCv_OVcep1UFCAv3VPYZ-I",
    alt: "Main studio shot",
  },
  {
    id: 2,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmOQ7TNML8hOCxVvujMPnkxv4UlUv_Z_WeU4NzOZEyU9LakNOlW-Ki9CsauP0WbvNHQ2rg1Z6IlI6S8zpzFia6jpMBRC1xBh2G7d8h0e_MW4DZm0XK2GJjIbGse09pJnhdrdVxUapa3xo-17IjfZpn75Hyixwk2Iy4NbDhUpiT8uBx4BblmJxCLaoYOY7anQaU6adMIEqaOpJ6SXBMdHDUQWBxm3aampng_uI4mHmc6X7rV5lh7B_bolUQ0GJfAW5jdjQ6GJdQyf8",
    alt: "Close up",
  },
  {
    id: 3,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvCYzoudnXiw9Olpm2O6ceKs9KVl6bgxrAhWOwlJwJMdyybontitQpW57IXVfXfRP4KB_0t010ncAbIsavTt9U_ChlwSZxcqtzHC6wIRIJvBPWpDQ4kTsje5URq4nhzyMA72DWEUoMkHKPiXjiztfiqTNzeBW5SI9AXdIFrHelw6uByvXyAJUHnFuuV8LZ6kG82GHe3T5BPcz8yxAa_x9OPIXBTb-tAqrYd53c6ZZbPCACZRXOOpv7imNd6a5tGhIKQr9syTOU_PY",
    alt: "Lifestyle",
  },
  {
    id: 4,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxLypGsAv_ly0IJvwnLjmdflEHJnk-MVxU7bk8X0QU8fi5D4LyORVyrxQ4LYgPYL7NylALLoPNwFukt2Ad3ErNnGgWZ16PQxX41RfRuiz4RJet64LOBzDwd2JPShb3tJV8EerQKWxISySVeLN3wZ3cPKyZ8DtLRLhCMXWuUC_HrIlXTxMlyWjlniapTM3ihVdf_pvufZ7kefKtBOVDLxQkornw7OJ5FDNN50OFETGAf_6lTi8SHPTuRRMUkL5C0VMtbpUHKTGnxho",
    alt: "Ear cups",
  },
  {
    id: 5,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-kKe1oWVE4gttfXVoyn_ldIyupPiDpEEDjSl73vMFEdbE8H241Ara0cgWZtmgSa8ee_HvOilJ1-RBDXX2srt-YDubX1pWPyy8e9F_o3GExW0KxSYPXD98aJe9NYbR4vY-l6oX7qb3g7g5hq6Oz0B3Dn8h92Cb74zix4RgSL66iJQ9wo3VcDJG2AT19SMzpP_Fu-qR3pbDeYCy-kTjc6txoP3JqF633ZxxrL3Rcf22LYZAg6n_6BJVBE35a-gBbHmIgV-r-7gbovE",
    alt: "Headband detail",
  },
  {
    id: 6,
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuApsyymv6PNkDdetV1imESL0jWTTq0kiSQlZfPHp4e0r_PtdkCR5X8lhMWIUVXvbiFoI_lfviP3tBUI8MYarqpO_PO8Uf_2pjIzwlYEc9chqjN3vuxQZYeBCX5ORwzsuKokuKk5sB6gfcIwjMN2bDgJw8xtm6orrIEwb4Y77ufYFJk4v97h_pkR_MFe4I_7rrsSRey75YVFlMqdE37B0diBsEnAzjL-FIt1oFlb_EUCMhHD-NfAeCSdj9PGBIuAiHFSrHYxKv151Xw",
    alt: "Worn lifestyle",
  },
];

const colors = [
  { id: "black", hex: "#1A1A1A", label: "Midnight Black" },
  { id: "silver", hex: "#E3E3E3", label: "Platinum Silver" },
  { id: "smoke", hex: "#3D4045", label: "Smoke Gray" },
];

const editions = ["Standard", "Refurbished"];

const highlights = [
  "Industry-leading noise cancellation",
  "Up to 30-hour battery life with quick charging",
  "Crystal clear hands-free calling",
];

const relatedProducts = [
  {
    id: 1,
    name: "Sony WF-1000XM4 Earbuds",
    price: "PKR 45,000",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1D3jpYa77uQMJHoafjlC68-uEa5WLAavrED-uNfUKj0-JAOMTKhICipQKI32ACAPdGBMdRtPRyaK2qz6ld1pe12Fo_1vZp-X121_ozX_j3qn9VG0XUMZ5Kxd_I4AlD7QWbsUilM14uFm-6msI71r9FUShEz9PjaUF4fGy5DLVtHOz-zqCJQ2HIFPPWz_wXP-QTJvsc-djnnth2xAgjUSsGECge5cCvRopJB1R3uabdPA1Jenhu-uCdelxhvOY69KNl8ygOU1K3bg",
  },
  {
    id: 2,
    name: "Sony WH-CH720N Noise Cancelling",
    price: "PKR 32,500",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBY2Msr5j6d1snCasH7RT0JvTcJrhcHi-kvcaHoXeXQGRp0tiHgUazlLsE9l1y-22Tsll4EYXfpdGJZul77J8p1Cy_Cze6UsCJcDx8ozK0STVyHfCajovLOv-3OpKzz23qZz_uXkS5TdyO_D2JZfWALMTbXLi67PGYC2EmOW1BHXhW0uxIuljQCmCegCoW4s9Uuw8MyB3bb4744yKJmTwoZNIOW2Yl094amDxQSRyjBrQu7RkiwMyUfvUhFN_TKCIgDfAH6OjW6TNM",
  },
  {
    id: 3,
    name: "Apple iPad Air M2",
    price: "PKR 185,000",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHNOjCMGnq_pWt6SigrEVJ87bUPSYoojCxvFVpW9NzbrHU0Sgb0Ai5fCJRzn0995uy-DWoEIZksWrlxsrbQxU47djaa_J75auORDdS4TPFJPZg7WlwODLNq34_7aO2ZzTdpcHtRGFSoG0GpIPCrZ-myK5AEWdFirUnW8W5qtBN_zG-KfNhEiXt3rVICcU5K5Ar00FF0UpV69q7sP04M3Cn2oW3_sHYjgUSgGVVMs1Y9WV4Ux7h_ARxVKg9Br5LfPnLgbbwMnakhdE",
  },
  {
    id: 4,
    name: "Bose QuietComfort Ultra",
    price: "PKR 92,000",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAH8pcBr7wQ7001AQBNu3A7DC5SXdChgi0BPLW5EhlzaoJYgUqy1yzWL3FqGyRsMpFCv3NYaLujXdfzVXgeTZdW0UjjIrOmwBHO6tBsxAPxs5-jQN94u4y3tGYoa7F5zUUcEzpX-hzNWR5qbkIvD1FZZQNWtCnLjr9JHFKW3SkRSUjnitxTulbkKG2KfB1erJxSL3pTHaTi-rh8u2PWr2T5jguXz_2Bs7OT_gV9Km4IQW25o8SbOIQcnGyNA8NOgn3GYp-ZVlF8F1w",
  },
];

const tabs = ["Description", "Specifications", "Reviews (1,234)", "Q&A"];

const Product = () => {
  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedEdition, setSelectedEdition] = useState("Standard");
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("Description");
  const [countdown, setCountdown] = useState(4 * 3600 + 22 * 60 + 15);

  // ── Countdown timer ────────────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const h = String(Math.floor(countdown / 3600)).padStart(2, "0");
  const m = String(Math.floor((countdown % 3600) / 60)).padStart(2, "0");
  const s = String(countdown % 60).padStart(2, "0");
  const countdownDisplay = `${h}h : ${m}m : ${s}s`;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="bg-[#f9f9f7] text-[#1a1c1b] min-h-screen">
      {/* ── Announcement Bar ── */}
      <div className="bg-[#1f108e] text-white text-center py-2 text-xs font-medium tracking-widest uppercase">
        Free Delivery Nationwide on orders above PKR 5,000
      </div>

      {/* ── Main Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* ── Product Section ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left — Image Gallery */}
          <div className="md:col-span-7 space-y-4 sm:space-y-6">
            {/* Main image */}
            <div className="relative group aspect-square bg-white rounded-xl overflow-hidden border border-[rgba(200,196,213,0.2)]">
              <img
                src={thumbnails[activeThumb].src}
                alt={thumbnails[activeThumb].alt}
                className="w-full h-full object-contain p-6 sm:p-12 transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#1f108e] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                Best Seller
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
              {thumbnails.map((thumb, i) => (
                <button
                  key={thumb.id}
                  onClick={() => setActiveThumb(i)}
                  className={`w-14 h-14 sm:w-20 sm:h-20 shrink-0 bg-white rounded-lg p-1.5 sm:p-2 transition-all ${
                    activeThumb === i
                      ? "border-2 border-[#3730a3]"
                      : "border border-[rgba(200,196,213,0.3)] hover:border-[#3730a3]"
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Product Details */}
          <div className="md:col-span-5 space-y-6 sm:space-y-8">
            {/* Title & Rating */}
            <div className="space-y-3 sm:space-y-4">
              <span className="inline-block bg-[#cdcafd] text-[#1f108e] font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                SONY OFFICIAL
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1a1c1b]">
                Sony WH-1000XM5 Noise Cancelling Wireless Headphones
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-1 text-[#511c00]">
                  {[...Array(4)].map((_, i) => (
                    <FaStar key={i} size={13} />
                  ))}
                  <FaStarHalf size={13} />
                  <span className="text-sm font-medium text-[#464553] ml-1">
                    (1,234 reviews)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
                  <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                  In Stock
                </div>
              </div>
            </div>

            {/* Price Card */}
            <div className="p-4 sm:p-6 bg-[#f4f4f2] rounded-xl space-y-4">
              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <span className="text-2xl sm:text-3xl font-bold text-[#1f108e]">
                  PKR 85,000
                </span>
                <span className="text-base sm:text-lg text-[#777584] line-through">
                  PKR 130,700
                </span>
                <span className="bg-[#ba1a1a] text-white text-xs font-bold px-2 py-1 rounded">
                  35% OFF
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-[#ffb694] bg-[#752c00] p-3 rounded-lg">
                <FaBolt size={14} />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Flash sale ends in:
                </span>
                <span className="text-xs sm:text-sm font-mono ml-auto">
                  {countdownDisplay}
                </span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#464553]">
                Color:{" "}
                <span className="text-[#1a1c1b]">
                  {colors.find((c) => c.id === selectedColor)?.label}
                </span>
              </span>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    title={color.label}
                    className={`w-8 h-8 rounded-full transition-all ${
                      selectedColor === color.id
                        ? "ring-2 ring-[#1f108e] ring-offset-2"
                        : "hover:ring-2 hover:ring-[#777584] ring-offset-2"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Edition Selector */}
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#464553]">
                Edition:
              </span>
              <div className="flex gap-3">
                {editions.map((edition) => (
                  <button
                    key={edition}
                    onClick={() => setSelectedEdition(edition)}
                    className={`px-5 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedEdition === edition
                        ? "bg-[#1f108e] text-white"
                        : "border border-[rgba(200,196,213,0.4)] text-[#464553] hover:bg-[#e8e8e6]"
                    }`}
                  >
                    {edition}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex gap-3 sm:gap-4">
                {/* Qty */}
                <div className="flex items-center border border-[rgba(200,196,213,0.4)] rounded-lg bg-white">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 sm:px-4 py-3 hover:text-[#1f108e] transition-colors"
                  >
                    <FaMinus size={11} />
                  </button>
                  <span className="w-10 sm:w-12 text-center font-bold text-sm">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3 sm:px-4 py-3 hover:text-[#1f108e] transition-colors"
                  >
                    <FaPlus size={11} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button className="flex-1 bg-[#1f108e] text-white font-bold rounded-lg hover:bg-[#3730a3] transition-all active:scale-95 flex items-center justify-center gap-2 text-xs sm:text-sm tracking-widest uppercase py-3">
                  <FaCartShopping size={14} />
                  <span className="hidden xs:inline">Add to Cart</span>
                  <span className="xs:hidden">Add</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => setWishlisted((w) => !w)}
                  className={`w-12 sm:w-14 border border-[rgba(200,196,213,0.4)] rounded-lg flex items-center justify-center transition-all ${
                    wishlisted
                      ? "bg-red-50 border-red-200 text-red-500"
                      : "hover:bg-red-50 hover:border-red-200 text-[#464553] hover:text-red-500"
                  }`}
                >
                  <FaHeart size={15} />
                </button>
              </div>

              {/* Buy Now */}
              <button className="w-full py-3 sm:py-4 border border-[rgba(200,196,213,0.4)] text-[#1f108e] font-bold rounded-lg hover:bg-[#e8e8e6] transition-all text-xs sm:text-sm tracking-widest uppercase">
                Buy It Now
              </button>
            </div>

            {/* Highlights + Shipping */}
            <div className="space-y-4 pt-2 sm:pt-4">
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 text-sm text-[#464553]"
                  >
                    <FaCircleCheck
                      size={15}
                      className="text-green-600 shrink-0 mt-0.5"
                    />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-[#eeeeec] rounded-lg space-y-4">
                <div className="flex items-start gap-3 sm:gap-4">
                  <FaTruckFast
                    size={17}
                    className="text-[#1f108e] mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1a1c1b]">
                      Free delivery by Thursday, 24 Oct
                    </p>
                    <p className="text-xs text-[#464553]">
                      Standard Shipping to{" "}
                      <span className="font-bold underline decoration-[#1f108e] underline-offset-2">
                        Karachi, Pakistan
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4 border-t border-[#c8c4d5] pt-4">
                  <FaRotateLeft
                    size={17}
                    className="text-[#1f108e] mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1a1c1b]">
                      30-day easy returns
                    </p>
                    <p className="text-xs text-[#464553]">
                      Change of mind applicable within 30 days of purchase.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Tabs Section ── */}
        <section className="mt-16 sm:mt-24">
          {/* Tab Bar — scrollable on mobile */}
          <div className="flex overflow-x-auto border-b border-[#c8c4d5] scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-4 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm tracking-widest uppercase transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? "text-[#1f108e] font-bold border-b-2 border-[#1f108e]"
                    : "text-[#464553] font-medium hover:text-[#1f108e]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-8 sm:py-12">
            {activeTab === "Description" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                <div className="space-y-5 sm:space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1a1c1b]">
                    Your World. Nothing Else.
                  </h3>
                  <p className="text-[#464553] leading-relaxed text-sm sm:text-base">
                    The WH-1000XM5 headphones rewrite the rules for
                    distraction-free listening. Two processors control eight
                    microphones for unprecedented noise cancellation and
                    exceptional call quality. With a newly developed driver,
                    DSEE Extreme and Hi-Res audio support the WH-1000XM5
                    headphones provide awe-inspiring audio quality.
                  </p>
                  <p className="text-[#464553] leading-relaxed text-sm sm:text-base">
                    Whether you're flying long-haul or relaxing in a café, the
                    WH-1000XM5 headphones deliver Sony's best ever noise
                    cancelling performance, keeping out even more high and
                    medium frequency sounds.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden border border-[rgba(200,196,213,0.2)]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc34V6JTDTjrutHo_U_FwDuAWQw0CJF2__tO0Zq44Xdoyg99Mymozz7Q_GfClNz7_5ijwTtGDAjh0gSmw47MsRJ6E1KtesV0EDfh_8baVRtxUU1FRdCLW_amEcFh03aljo_KSQqt6XqUNXG3vChlnim9k_c2qdZcBaWiYHwd63N1Lyt0jKKjZDyicFe_zt79M09Nt5ihhPB4Ll-oc9ms0tdlY-5M4yJnjpNBDreqsVYsIW5MEMLlxAJZXGbdsbGucFF_4YZzSM7HA"
                    alt="Headphone detail"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ) : (
              <p className="text-[#464553] text-sm sm:text-base">
                Content for {activeTab} coming soon.
              </p>
            )}
          </div>
        </section>

        {/* ── Related Products ── */}
        <section className="py-16 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 sm:mb-12 text-[#1a1c1b]">
            You might also like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {relatedProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="aspect-square bg-white rounded-xl mb-3 sm:mb-4 overflow-hidden border border-[rgba(200,196,213,0.2)] relative">
                  <img
                    src={product.src}
                    alt={product.name}
                    className="w-full h-full object-contain p-4 sm:p-8 group-hover:scale-110 transition-transform duration-300"
                  />
                  <button className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <FaBagShopping size={14} className="text-[#1f108e]" />
                  </button>
                </div>
                <h4 className="font-bold text-[#1a1c1b] mb-1 text-xs sm:text-sm leading-tight">
                  {product.name}
                </h4>
                <p className="text-[#1f108e] font-bold text-sm sm:text-base">
                  {product.price}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Product;
