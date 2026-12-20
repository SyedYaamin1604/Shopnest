import { useState } from "react";
import {
  FaMagnifyingGlass,
  FaCalendarDays,
  FaChevronDown,
  FaFilter,
} from "react-icons/fa6";

const shopNestOrders = [
  {
    id: 1,
    orderNumber: "ORD-2024-58291",
    placedOn: "Oct 24, 2024",
    status: "Delivered",
    itemsLabel: "3 items in package",
    total: "PKR 48,500",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-X0YVP_-OMSvI0HmhUQceXvDhHE6YAcFg_fVlNTa7HpNgSkbNzC1NK8E6QVi7yKVlYwMp0a1vipYCyT5iwDMDEjB56EQHSt84ZTJX6GtFU7cHjYt4wF2KmTHk4CCT36cKu7JJg1n6Z6GZ3Z3fnZMyic_eOdGTHCiqs_ZBhFA0Xx0L8bjGxDqOQrRPUU-V0n_82IRE9qnxl5-MExFBwAcssfhmlGgiIiOUg80Lk3V1biUrVYzt7DJXUkOa_6lXbbACJQFrN7BHCCQ",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3vlVbvuEiijHqsXJm07M8-V9MdZXzOrm_fZHTRAloOVaA1JEukygqoiZx8fS6w6qYKhedt5lCyF8nV-SL7UFRo1UmlD4P8XjxuvCYUccxKn5Vhv0HW9wgTlxny-hZsaDCGH0WZZLs9yUzPmOuK7B0fQqYO3kIDvjqYvChj5oJxv-uSxyu81G2_Vg885DzoMKdFguKpb2wuvMathuzE6I5Qba5T8kawqQgP70XGKZRH08YSBq9YSghXtrYqqlnXryf662KumCrVLo",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiUBRfJSnhjRcNbk0Qk0eI9CQawHNHfCXG7GZH2ITFlpvSnS5RoCqfhBblA6Z96JO1JAlpr_-uLLYms4bpyfVT7L0f6hE8P3akj2C2W1M-VIKL8DEWtNGWzEnx0simu8moC6jzVOnKtitpab6kDnbvjh2nSGGRTMZRcwyz_UFYCTdVidjYG7xBR1u0OTIWOUq0eVFFv7zp3-xJYJNdzmehHRewXn4fbdtKp0-ofZITDiKMCaECVzh0lbHCQ6NjzfVpvx9Ll_-U-68",
    ],
    extraCount: 1,
  },
  {
    id: 2,
    orderNumber: "ORD-2024-61022",
    placedOn: "Nov 2, 2024",
    status: "Processing",
    itemsLabel: "1 item in package",
    total: "PKR 12,500",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvzU1VMAGG91x6AzuDv_0T1-tY7b9N9uYFITQT3mtwNviC7skmeVPlPJmq6sgfpmySqvhAYzgIY6Ld4EYwgwadCzsQlnynH6kOl3oYqNX8j5BvxpkWDQeqY7DkdLnXvMUHiutrpnYOZhvhzwAcANGHh7d0o18UcjalWZGnjXy4yNvRZ3JqFMMvbozj03M4PA506p76K8Eh997T1J3LVsVKyeK79LynGCtTzxuRuNzPOdXeoAKgxt5cXC-OJPN14dGoxTa-UT0kpOA",
    ],
    extraCount: 0,
  },
  {
    id: 3,
    orderNumber: "ORD-2024-49210",
    placedOn: "Sept 15, 2024",
    status: "Cancelled",
    itemsLabel: "2 items total",
    total: "PKR 18,900",
    cancelled: true,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCT9EiejOMQ2DbBa5EFRHtxnARBkkymOHbTm8dS2D0ffO9LFCdoduPJjTTJXVqevXga2hDfEesk46CMPh7zrAQaT65NbGgVD_QwNjiDhJnGh8-WiZz3ZlJKJKQuuOFJJTNPcttk1k-q-7enfQCcdBRAAuCX0j6n-VYt32F0fgHqdu-E-o90nQiGh6zFyRTEgrTkFu963II403M2PXCqCg8Ei-nkyvpsILC1JqKeYopr3nczZQScRArcJd_dru-jJlQEVNO0jFwDpI0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDLOq_3Ddg5rY2WYBlgSKQoju45rWV4qaQZcigELV2TGzJEJwRrN0RGETFs2c3JqdAnit_ME6zbNrAmCJ6gjoxATS5Ys8nyQTVKj9cg4NaRMWotnJgvmjkV4w2faXNgpNM8gLvfnxAFHQvFmdakKfr-fwwKRmCag6tADP430fhU25cxHNlLJzqP2r00VEGOoXeMrql85LBYNP0hEvh6-xy4m0ZgyY1vyCxRRUNIE-WZCh_jq03xlqgU8zLug8ndByFaZf0x871y4c",
    ],
    extraCount: 0,
  },
  {
    id: 4,
    orderNumber: "ORD-2024-63104",
    placedOn: "Nov 10, 2024",
    status: "Shipped",
    itemsLabel: "2 items in package",
    total: "PKR 26,300",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvzU1VMAGG91x6AzuDv_0T1-tY7b9N9uYFITQT3mtwNviC7skmeVPlPJmq6sgfpmySqvhAYzgIY6Ld4EYwgwadCzsQlnynH6kOl3oYqNX8j5BvxpkWDQeqY7DkdLnXvMUHiutrpnYOZhvhzwAcANGHh7d0o18UcjalWZGnjXy4yNvRZ3JqFMMvbozj03M4PA506p76K8Eh997T1J3LVsVKyeK79LynGCtTzxuRuNzPOdXeoAKgxt5cXC-OJPN14dGoxTa-UT0kpOA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3vlVbvuEiijHqsXJm07M8-V9MdZXzOrm_fZHTRAloOVaA1JEukygqoiZx8fS6w6qYKhedt5lCyF8nV-SL7UFRo1UmlD4P8XjxuvCYUccxKn5Vhv0HW9wgTlxny-hZsaDCGH0WZZLs9yUzPmOuK7B0fQqYO3kIDvjqYvChj5oJxv-uSxyu81G2_Vg885DzoMKdFguKpb2wuvMathuzE6I5Qba5T8kawqQgP70XGKZRH08YSBq9YSghXtrYqqlnXryf662KumCrVLo",
    ],
    extraCount: 0,
  },
  {
    id: 5,
    orderNumber: "ORD-2024-55678",
    placedOn: "Oct 2, 2024",
    status: "Delivered",
    itemsLabel: "1 item in package",
    total: "PKR 9,800",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiUBRfJSnhjRcNbk0Qk0eI9CQawHNHfCXG7GZH2ITFlpvSnS5RoCqfhBblA6Z96JO1JAlpr_-uLLYms4bpyfVT7L0f6hE8P3akj2C2W1M-VIKL8DEWtNGWzEnx0simu8moC6jzVOnKtitpab6kDnbvjh2nSGGRTMZRcwyz_UFYCTdVidjYG7xBR1u0OTIWOUq0eVFFv7zp3-xJYJNdzmehHRewXn4fbdtKp0-ofZITDiKMCaECVzh0lbHCQ6NjzfVpvx9Ll_-U-68",
    ],
    extraCount: 0,
  },
  {
    id: 6,
    orderNumber: "ORD-2024-52200",
    placedOn: "Sept 28, 2024",
    status: "Returned",
    itemsLabel: "1 item returned",
    total: "PKR 14,200",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCT9EiejOMQ2DbBa5EFRHtxnARBkkymOHbTm8dS2D0ffO9LFCdoduPJjTTJXVqevXga2hDfEesk46CMPh7zrAQaT65NbGgVD_QwNjiDhJnGh8-WiZz3ZlJKJKQuuOFJJTNPcttk1k-q-7enfQCcdBRAAuCX0j6n-VYt32F0fgHqdu-E-o90nQiGh6zFyRTEgrTkFu963II403M2PXCqCg8Ei-nkyvpsILC1JqKeYopr3nczZQScRArcJd_dru-jJlQEVNO0jFwDpI0",
    ],
    extraCount: 0,
  },
  {
    id: 7,
    orderNumber: "ORD-2024-48800",
    placedOn: "Sept 5, 2024",
    status: "Returned",
    itemsLabel: "2 items returned",
    total: "PKR 21,600",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDLOq_3Ddg5rY2WYBlgSKQoju45rWV4qaQZcigELV2TGzJEJwRrN0RGETFs2c3JqdAnit_ME6zbNrAmCJ6gjoxATS5Ys8nyQTVKj9cg4NaRMWotnJgvmjkV4w2faXNgpNM8gLvfnxAFHQvFmdakKfr-fwwKRmCag6tADP430fhU25cxHNlLJzqP2r00VEGOoXeMrql85LBYNP0hEvh6-xy4m0ZgyY1vyCxRRUNIE-WZCh_jq03xlqgU8zLug8ndByFaZf0x871y4c",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvzU1VMAGG91x6AzuDv_0T1-tY7b9N9uYFITQT3mtwNviC7skmeVPlPJmq6sgfpmySqvhAYzgIY6Ld4EYwgwadCzsQlnynH6kOl3oYqNX8j5BvxpkWDQeqY7DkdLnXvMUHiutrpnYOZhvhzwAcANGHh7d0o18UcjalWZGnjXy4yNvRZ3JqFMMvbozj03M4PA506p76K8Eh997T1J3LVsVKyeK79LynGCtTzxuRuNzPOdXeoAKgxt5cXC-OJPN14dGoxTa-UT0kpOA",
    ],
    extraCount: 0,
  },
  {
    id: 8,
    orderNumber: "ORD-2024-59900",
    placedOn: "Oct 30, 2024",
    status: "Processing",
    itemsLabel: "1 item in package",
    total: "PKR 7,400",
    cancelled: false,
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3vlVbvuEiijHqsXJm07M8-V9MdZXzOrm_fZHTRAloOVaA1JEukygqoiZx8fS6w6qYKhedt5lCyF8nV-SL7UFRo1UmlD4P8XjxuvCYUccxKn5Vhv0HW9wgTlxny-hZsaDCGH0WZZLs9yUzPmOuK7B0fQqYO3kIDvjqYvChj5oJxv-uSxyu81G2_Vg885DzoMKdFguKpb2wuvMathuzE6I5Qba5T8kawqQgP70XGKZRH08YSBq9YSghXtrYqqlnXryf662KumCrVLo",
    ],
    extraCount: 0,
  },
];

const shopNestOrderTabs = [
  "All Orders",
  "Active",
  "Delivered",
  "Cancelled",
  "Returns",
];

const ProfileOrders = () => {
  const [activeTab, setActiveTab] = useState("All Orders");
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleTab = (tab: string) => {
    setActiveTab(tab);
    setVisibleCount(3);
  };

  const filteredOrders =
    activeTab === "All Orders"
      ? shopNestOrders
      : activeTab === "Active"
        ? shopNestOrders.filter(
            (order) =>
              order.status === "Processing" || order.status === "Shipped",
          )
        : activeTab === "Delivered"
          ? shopNestOrders.filter((order) => order.status === "Delivered")
          : activeTab === "Cancelled"
            ? shopNestOrders.filter((order) => order.status === "Cancelled")
            : shopNestOrders.filter((order) => order.status === "Returned");

  const displayedOrders = filteredOrders.slice(0, visibleCount);

  return (
    <div className="w-full min-w-0">
      {/* Header Section Start */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black tracking-tight text-(--primary) mb-2">
            My Orders
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base font-medium">
            Manage and track your premium boutique purchases.
          </p>
        </div>
        <div className="relative w-full lg:w-80 border border-gray-300 rounded-xl">
          <input
            className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-(--primary) rounded-lg py-3 pl-4 pr-12 text-sm outline-0 italic"
            placeholder="Search orders..."
            type="text"
          />
          <FaMagnifyingGlass className="absolute right-4 top-1/2 -translate-y-1/2 text-outline text-sm" />
        </div>
      </div>
      {/* Header Section End */}

      {/* Tab Navigation & Filters Start */}
      <div className="mb-8 flex flex-col gap-6">
        <div className="flex items-center gap-6 sm:gap-8 border-b border-(--primary)/20 overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {shopNestOrderTabs.map((tab) => {
            return (
              <button
                key={tab}
                className={
                  activeTab === tab
                    ? "text-sm font-bold text-(--theme-text) border-b-2 border-(--primary) pb-4 whitespace-nowrap cursor-pointer shrink-0"
                    : "text-sm font-medium text-gray-400 hover:text-(--theme-text) hover:border-b-2 hover:border-(--primary) pb-4 transition-colors whitespace-nowrap cursor-pointer shrink-0"
                }
                onClick={() => toggleTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold uppercase tracking-wider text-zinc-500 cursor-pointer">
            <FaCalendarDays className="text-sm" />
            Last 3 Months
            <FaChevronDown className="text-sm" />
          </button>
          <button className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold uppercase tracking-wider text-zinc-500 cursor-pointer">
            Status: Any
            <FaFilter className="text-sm" />
          </button>
        </div>
      </div>
      {/* Tab Navigation & Filters End */}

      {/* Order Cards List Start */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-6 sm:space-y-8">
          {displayedOrders.map((order) => {
            return (
              <div
                key={order.id}
                className={
                  order.cancelled
                    ? "bg-surface-container-lowest rounded-xl border border-gray-300 overflow-hidden opacity-80 grayscale-[0.3]"
                    : "bg-surface-container-lowest rounded-xl border border-gray-300 overflow-hidden transition-all hover:border-primary/30"
                }
              >
                {/* Card Header Start */}
                <div className="p-4 sm:p-6 bg-surface-container-low/50 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 lg:gap-4">
                  <div className="flex flex-wrap gap-6 sm:gap-8">
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-outline mb-1">
                        Order Number
                      </p>
                      <p className="text-sm font-bold text-(--theme-text)">
                        {order.orderNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-outline mb-1">
                        Placed On
                      </p>
                      <p className="text-sm font-medium">{order.placedOn}</p>
                    </div>
                  </div>
                  {order.status === "Delivered" ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-(--success)/10 text-(--success) rounded-full text-[11px] font-bold uppercase tracking-wider w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-(--success)/90"></span>
                      Delivered
                    </div>
                  ) : order.status === "Processing" ||
                    order.status === "Shipped" ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-(--primary)/10 text-(--primary) rounded-full text-[11px] font-bold uppercase tracking-wider w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-(--primary) animate-pulse"></span>
                      {order.status}
                    </div>
                  ) : order.status === "Returned" ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-200 text-yellow-700 rounded-full text-[11px] font-bold uppercase tracking-wider w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                      Returned
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-(--salered)/20 text-(--salered) rounded-full text-[11px] font-bold uppercase tracking-wider w-fit">
                      Cancelled
                    </div>
                  )}
                </div>
                {/* Card Header End */}

                {/* Card Body Start */}
                <div className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-4">
                      {order.images.map((image, index) => {
                        return (
                          <div
                            key={index}
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg border-2 border-white bg-white overflow-hidden shrink-0 relative"
                          >
                            <img
                              alt={order.orderNumber}
                              className="w-full h-full object-cover"
                              src={image}
                            />
                            {order.extraCount > 0 &&
                            index === order.images.length - 1 ? (
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <span className="text-xs font-bold text-white">
                                  +{order.extraCount} more
                                </span>
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                    <div className="ml-2 sm:ml-4">
                      <p className="text-xs font-medium text-zinc-500 mb-1">
                        {order.itemsLabel}
                      </p>
                      <p
                        className={
                          order.cancelled
                            ? "text-lg font-bold text-outline"
                            : "text-lg font-bold"
                        }
                      >
                        {order.total}
                      </p>
                    </div>
                  </div>

                  {order.status === "Delivered" ? (
                    <div className="flex flex-wrap gap-3">
                      <button className="px-6 py-2.5 bg-(--primary) text-white text-xs font-bold rounded-lg hover:opacity-90 transition-all cursor-pointer">
                        Reorder
                      </button>
                      <button className="px-6 py-2.5 border border-(--theme-text) text-(--theme-text) text-xs font-bold rounded-lg hover:bg-(--primary) hover:text-(--secondary-text) transition-all cursor-pointer">
                        Write Review
                      </button>
                      <button className="px-4 py-2.5 text-zinc-500 text-xs font-semibold hover:underline cursor-pointer">
                        Return
                      </button>
                    </div>
                  ) : order.status === "Processing" ||
                    order.status === "Shipped" ? (
                    <div className="flex flex-wrap gap-3">
                      <button className="px-6 py-2.5 bg-(--primary) text-white text-xs font-bold rounded-lg hover:opacity-90 transition-all cursor-pointer">
                        Track Order
                      </button>
                      <button className="px-6 py-2.5 text-zinc-500 text-xs font-semibold hover:text-error transition-all cursor-pointer">
                        Cancel Order
                      </button>
                    </div>
                  ) : order.status === "Returned" ? (
                    <div className="flex flex-wrap gap-3">
                      <button className="px-6 py-2.5 border border-(--theme-text) text-(--theme-text) text-xs font-bold rounded-lg hover:bg-(--primary) hover:text-(--secondary-text) transition-all cursor-pointer">
                        View Refund Status
                      </button>
                      <button className="px-6 py-2.5 bg-(--primary) text-white text-xs font-bold rounded-lg hover:opacity-90 transition-all cursor-pointer">
                        Reorder
                      </button>
                    </div>
                  ) : (
                    <div>
                      <button className="px-6 py-2.5 border border-(--theme-text) text-(--theme-text) text-xs font-bold rounded-lg hover:bg-(--primary) hover:text-(--secondary-text) transition-all cursor-pointer">
                        Reorder
                      </button>
                    </div>
                  )}
                </div>
                {/* Card Body End */}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border border-gray-300 rounded-xl bg-surface-container-lowest">
          <p className="text-zinc-500 text-sm font-medium">
            No orders found in "{activeTab}".
          </p>
        </div>
      )}
      {/* Order Cards List End */}

      {/* Empty State / Pagination Hint Start */}
      <div className="mt-12 sm:mt-16 text-center py-10 sm:py-12 border-t border-outline-variant/10">
        <p className="text-outline text-sm font-medium mb-4 italic">
          Showing {displayedOrders.length} of {filteredOrders.length} orders
        </p>
        {visibleCount < filteredOrders.length ? (
          <button
            className="px-8 py-3 bg-surface-container-high text-zinc-500 text-xs font-bold rounded-lg hover:bg-outline-variant transition-all uppercase tracking-widest cursor-pointer"
            onClick={() => setVisibleCount(visibleCount + 3)}
          >
            Load More Orders
          </button>
        ) : null}
      </div>
      {/* Empty State / Pagination Hint End */}
    </div>
  );
};

export default ProfileOrders;
