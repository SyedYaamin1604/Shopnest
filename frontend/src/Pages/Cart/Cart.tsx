import { FaArrowLeft, FaLock, FaCheckCircle } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { MdCreditCard, MdPayments, MdErrorOutline } from "react-icons/md";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const cartItems = [
  {
    id: 1,
    name: "Velocity Performance Runner",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnwCNJDePjNIqJY6PDXQW9PYg3ZwubaT0I1Xy4RKcVrLvFIr3RZBUp-fUqJUnYGiTtkNJvNebZQANgeap5YzdFICn1D6xljKGuQ_ErHC2vLY2z9KstOf7wM-mVFwmXzI7ftKgx9x4q9kP9NAAorGu4jYGH4VW6xGTwHqnO7-PGkeXA39wsrS5zxj4XnCB1k7Qbuty5nbQTG5bkWZ5so2x1OIkEnu2smsapcmtS9gg4xV6DzY2cnW2HTt141HBIYKFEaqI24c84FSQ",
    attributes: [
      { label: "Color", value: "Crimson Red" },
      { label: "Size", value: "EU 42" },
    ],
    stock: "in_stock",
    stockLabel: "In Stock",
    unitPrice: "PKR 12,500",
    totalPrice: "PKR 12,500",
    qty: 1,
  },
  {
    id: 2,
    name: "Heritage Quartz Minimalist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEyBWqgI6XKiWrrGYBDVilhn4t-RPRnmsZ-sW5UMLpsBbD1jQzVVTKHURi0t-ZXpK_3RJ0Ki1cIgicLA3soFAgXJprGk829aOLh7exU7SZQhRFqrZvrVGC_BaCmk4-7rOCn-Ob0iiQRiLL2E-MKxefNzf8FOSUQElXZIEHA2Ss2N5U8zhymrgSkYtETX1yuU_h3bZGcC8kH7jbp5FslEeRiXf7-zFcc-2m5_rfTdmgXsX477dvAykRK294YiO2eC9hE5oSQUDiHhQ",
    attributes: [{ label: "Color", value: "Silver Mist" }],
    stock: "low_stock",
    stockLabel: "Only 2 left",
    unitPrice: "PKR 8,900",
    totalPrice: "PKR 8,900",
    qty: 1,
  },
  {
    id: 3,
    name: "Studio Pro Over-Ear Wireless",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPpWRzGQUIaTWovSPIlvlvoaZG2AYPC31uJyN5Bri-hBAIquADo3LMVcQKyQ7IYnLKvEtH8lDGQQ5InMn5pFY-uWX2B8oNmihHz952YCvegQcM4elYbuBZwSgvEOadpeLIRO69UiTdwDRE805K9jPEq31Ptu5oPxuZ0JSZNg-IxC9RVsloo0eMsXKw4yVEdoyGWJj_8xuFeWWGwsAzBTl1v1jaZmyh60uguTz-LU1ycEb9-k4roDH2Z4oRK6eVT0yH98bmr9Uh86E",
    attributes: [{ label: "Style", value: "Matte Black" }],
    stock: "in_stock",
    stockLabel: "In Stock",
    unitPrice: "PKR 15,000",
    totalPrice: "PKR 30,000",
    qty: 2,
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

const Cart = () => {
  return (
    <div className="min-h-screen bg-[#f9f9f7] text-[#1a1c1b]">
      {/* ── Announcement ── */}
      <div className="bg-[#1f108e] text-white text-center py-2 text-[11px] font-bold tracking-widest uppercase">
        Free delivery on orders over PKR 5,000 | shop Pakistan's finest
      </div>

      {/* ── Main ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20">
        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-8 xl:gap-12 items-start">
          {/* ── Left: Cart Items ── */}
          <section className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#c8c4d5]/20">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1f108e]">
                Shopping Cart (3 items)
              </h1>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded border-[#c8c4d5] text-[#1f108e] focus:ring-[#1f108e] w-4 h-4"
                />
                <span className="text-sm font-medium text-[#464553]">
                  Select all
                </span>
              </label>
            </div>

            {/* Items */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-4 sm:p-5 border border-[#c8c4d5]/30"
                >
                  {/* Mobile: stacked; md+: row */}
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                    {/* Checkbox + Image */}
                    <div className="flex items-start gap-3 sm:gap-4 shrink-0">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="rounded border-[#c8c4d5] text-[#1f108e] focus:ring-[#1f108e] w-4 h-4 mt-1"
                      />
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-[#f4f4f2] shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grow min-w-0 space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <a
                          href="#"
                          className="text-base sm:text-lg font-bold hover:text-[#1f108e] transition-colors leading-tight line-clamp-2"
                        >
                          {item.name}
                        </a>
                        <button className="text-[#777584] hover:text-red-500 transition-colors shrink-0 p-0.5">
                          <FiX className="text-lg" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-[#464553]">
                        {item.attributes.map((attr) => (
                          <span key={attr.label}>
                            {attr.label}:{" "}
                            <span className="font-medium text-[#1a1c1b]">
                              {attr.value}
                            </span>
                          </span>
                        ))}
                      </div>

                      {item.stock === "in_stock" ? (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                          <FaCheckCircle className="text-sm" />
                          {item.stockLabel}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600">
                          <MdErrorOutline className="text-sm" />
                          {item.stockLabel}
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        {/* Qty Control */}
                        <div className="flex items-center border border-[#c8c4d5]/40 rounded-lg overflow-hidden select-none">
                          <button className="px-3 py-1 text-lg hover:bg-[#eeeeec] transition-colors">
                            −
                          </button>
                          <span className="px-4 text-sm font-semibold min-w-8 text-center">
                            {item.qty}
                          </span>
                          <button className="px-3 py-1 text-lg hover:bg-[#eeeeec] transition-colors">
                            +
                          </button>
                        </div>
                        <button className="text-xs font-bold tracking-widest uppercase text-[#1f108e] hover:underline underline-offset-4">
                          Save for later
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1 sm:min-w-27.5">
                      <p className="text-xs text-[#464553]">
                        {item.unitPrice} / unit
                      </p>
                      <p className="text-lg sm:text-xl font-black text-[#1f108e]">
                        {item.totalPrice}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue shopping */}
            <div className="pt-5 border-t border-[#c8c4d5]/15">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1f108e] group"
              >
                <FaArrowLeft className="transition-transform group-hover:-translate-x-1" />
                Continue Shopping
              </a>
            </div>
          </section>

          {/* ── Right: Order Summary ── */}
          <aside className="lg:sticky lg:top-24">
            <div className="bg-white rounded-xl border border-[#c8c4d5]/25 p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-[#1a1c1b]">
                Order Summary
              </h2>

              {/* Line items */}
              <div className="space-y-3">
                {[
                  { label: "Subtotal (3 items)", value: "PKR 51,400" },
                  { label: "Estimated Shipping", value: "FREE", green: true },
                  { label: "Taxes (3%)", value: "PKR 1,540" },
                  { label: "Discount", value: "PKR 0" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between text-sm text-[#464553]"
                  >
                    <span>{row.label}</span>
                    <span
                      className={`font-medium ${
                        row.green ? "text-emerald-600" : "text-[#1a1c1b]"
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div>
                <label className="block text-[11px] font-bold tracking-widest uppercase text-[#464553] mb-2">
                  Apply Coupon
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="grow bg-[#f4f4f2] border-none rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#1f108e] outline-none"
                  />
                  <button className="px-5 py-2 bg-[#5b5a86] hover:bg-[#1f108e] text-white text-xs font-bold rounded-lg uppercase tracking-wider transition-all">
                    Apply
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="pt-5 border-t border-[#c8c4d5]/15">
                <div className="flex justify-between items-baseline">
                  <span className="text-base font-bold">Total</span>
                  <span className="text-2xl sm:text-3xl font-black text-[#1f108e]">
                    PKR 52,940
                  </span>
                </div>
              </div>

              {/* CTA */}
              <button className="w-full bg-[#3730a3] hover:bg-[#1f108e] text-white py-3.5 sm:py-4 rounded-xl font-bold tracking-wide transition-all shadow-lg shadow-[#1f108e]/10 active:scale-[0.98] text-sm sm:text-base">
                Proceed to Checkout
              </button>

              {/* Payment methods */}
              <div>
                <p className="text-center text-[10px] font-bold tracking-widest uppercase text-[#777584] mb-3">
                  Secure Payment Methods
                </p>
                <div className="flex flex-wrap justify-center gap-4 items-center">
                  <MdCreditCard className="text-[#1f108e] opacity-60 text-2xl" />
                  <MdPayments className="text-[#1f108e] opacity-60 text-2xl" />
                  <div className="flex items-center gap-1 grayscale opacity-50 hover:grayscale-0 transition-all">
                    <div className="w-8 h-4 bg-[#1f108e] rounded-sm" />
                    <span className="text-[8px] font-bold">JAZZCASH</span>
                  </div>
                  <div className="flex items-center gap-1 grayscale opacity-50 hover:grayscale-0 transition-all">
                    <div className="w-8 h-4 bg-emerald-600 rounded-sm" />
                    <span className="text-[8px] font-bold">EASYPAISA</span>
                  </div>
                </div>
              </div>

              {/* SSL notice */}
              <div className="flex items-start gap-3 p-3 bg-[#f4f4f2] rounded-lg">
                <FaLock className="text-[#1f108e] mt-0.5 shrink-0 text-sm" />
                <p className="text-[10px] leading-relaxed text-[#464553] font-medium">
                  Your data is protected with 256-bit SSL encryption. By
                  proceeding, you agree to ShopNest's Terms of Service and
                  Privacy Policy.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Cart;
