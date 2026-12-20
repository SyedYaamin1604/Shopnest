import { IoSearchOutline, IoNotificationsOutline, IoCalendarOutline } from "react-icons/io5";
import { FaWallet, FaBagShopping, FaUserPlus, FaChartLine, FaArrowTrendUp, FaArrowTrendDown, FaArrowRightLong } from "react-icons/fa6";

const shopNestMetrics = [
  { id: 1, icon: <FaWallet />, label: "Total Revenue", value: "PKR 1.2M", badge: "+12.5%", badgeType: "up" },
  { id: 2, icon: <FaBagShopping />, label: "Total Orders", value: "842", badge: "+8.2%", badgeType: "up" },
  { id: 3, icon: <FaUserPlus />, label: "New Customers", value: "124", badge: "+15.1%", badgeType: "up" },
  { id: 4, icon: <FaChartLine />, label: "Avg Order Value", value: "PKR 14,500", badge: "-2.4%", badgeType: "down" },
];

const shopNestRecentOrders = [
  { id: "#SN-9842", customer: "Ahmed Khan", date: "Oct 24, 2023", amount: "PKR 22,400", status: "Processing" },
  { id: "#SN-9841", customer: "Zoya Malik", date: "Oct 23, 2023", amount: "PKR 45,000", status: "Shipped" },
  { id: "#SN-9840", customer: "Imran Sheikh", date: "Oct 23, 2023", amount: "PKR 12,800", status: "Delivered" },
  { id: "#SN-9839", customer: "Sana Javed", date: "Oct 22, 2023", amount: "PKR 8,500", status: "Cancelled" },
  { id: "#SN-9838", customer: "Omar Farooq", date: "Oct 21, 2023", amount: "PKR 31,200", status: "Delivered" },
];

const shopNestTopProducts = [
  {
    id: 1,
    name: "Artisan Leather Sneakers",
    meta: "124 Sold · PKR 1.8M",
    trend: "up",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7IuBkLRrZe1W3CY-JuWYE_BmGrvAr_n_7QTiLKnadIpAC-Rtvp8J414722jJSH6cA83WCPrXQueUXieVGkRRUK8rYxdmMMGKiTuhVan0TQAF8G79cCqxQhmaVy-Ampjn_YBT3GqrNYQHxuzppn3lZ95jxMye__U940EcgoFejbm2Xp3veN78cCLHs5MP3FKirmlww0yazerDJg3_wxVF6sJpLId5tjJe2qU8wwaoObW9idc_AJQoUtBNdlT439Umw8wkWf3kpz1k",
  },
  {
    id: 2,
    name: "Nomad Ceramic Timepiece",
    meta: "98 Sold · PKR 920K",
    trend: "up",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcIjFoGCmXesCuGb9F5CvsdwUxVVMNmggBxl4tdKdYf7wqZjZ-Xar-VEicGFLRXAv6ICMqO1lQHGxpVhPBR2abRAxuc5f6a1scSwDRCh_qJEvpXs-nEvRAIOS2hy8gHG-Caz_0aEc53mKHUueOON9z-3TXdtoocNXYdQjluaKO6msAfE9cR0e_uKDBKfsMx0ZyiQqwL4uwSYb-60SlVblURxGX8yRDksUXgxHk_-_sXWYJbBw8rUDQZRXyiNf9Auu46vK9bBiGcw8",
  },
  {
    id: 3,
    name: "Velo-City Carbon Runners",
    meta: "82 Sold · PKR 1.2M",
    trend: "flat",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBibGH9koOJAB5ecwvnw_u7cri5bP6QF6EMSvr8Ki6ZhMaL4dTT0ZcwIij5twzr8HBNeUCrrZwDQdQMQk3zAIXw9nhgZ5HmBhxpDFFKr5hEkexMn0Bn-KNVuKNWSkhEtugUrs2HTBWLSAF38tUvGoAzKzHwrZEoWswn8sd2Y2YA5MdEoeU_VDDPImeybvqcmXeKnGb1ZVGFjMLw3eeQ1jW1B8nvhk1auLINK68nVCEG8Yafm6gIot9KcDDJbRIkpMqglGsavxViodw",
  },
  {
    id: 4,
    name: "Atelier Oversized Tote",
    meta: "45 Sold · PKR 380K",
    trend: "down",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSFQ3bTVqtTsfRzMZrlPVu4Ctr5yLRk-sogYvJjC-ANMgQM8u5FLqo5OKsnzxeLwaREvJ6T8G8s-PDO2OWyOSbR3QKzqGTjR63Vj3PCz4M_uASsOCx4StC5VpRfhGYonMjIIgDaAmL4iWRsEQOGtLn-eX2WvaAIrHk-QQ89YxfBEullS7zM6RR6fJ5YY_Ow1TgKr7QpBHEHFnUqoWxKPpt-nf3Z9qkvoFNX_6yBHI-_u-VukFjb2XcKNr0zIxmshdFCdnpgkMa1j4",
  },
];

const AdminDashboard = () => {
  return (
    <div className="w-full min-h-screen bg-[#F9F9F7]">
      {/* TopNavBar Start */}
      <header className="sticky top-0 z-40 w-full h-16 bg-[#F9F9F7]/80 backdrop-blur-md border-b border-[#C8C4D5]/20 flex items-center justify-between px-4 sm:px-8 gap-5">
        <div className="flex items-center gap-4 w-full">
          <div className="relative group w-full">
            <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777584] text-sm" />
            <input
              className="bg-[#F4F4F2] border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-[#3730A3] lg:w-full sm:w-64 transition-all outline-0"
              placeholder="Search orders, customers..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <button className="text-[#464553] hover:text-[#1F108E] transition-colors">
            <IoNotificationsOutline className="text-xl" />
          </button>
          <div className="h-8 w-px bg-[#C8C4D5]/20 hidden sm:block"></div>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-[#1F108E] leading-none uppercase tracking-wider">Admin Profile</p>
              <p className="text-[10px] text-zinc-500 mt-1">ShopNest Curator</p>
            </div>
            <img
              alt="Admin Avatar"
              className="h-9 w-9 rounded-full object-cover border border-[#C8C4D5]/20 group-hover:border-[#1F108E]/40 transition-all"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASCzH_LjSnL3TnBPEQ5oGdj6_CnEqw6NMjj30eC5JcOfs9bNMhK7TwLxkQNfYHfY9zTvCUMQ17I90MRcHMfwY_xT17_lG8ZdNcMR3MDHJ8JiA0z2TP94_DDUI-BkVajRQmS4m79tBDqxiTL2nnj1dlf2Z71RlvrFizAvetZFChnteCmUyevQyh6vlWyoWOVjsWjJChoWtzLSOTsbL3sZaUIWpkUtlF9vA4b3fu6wwfNAaGE3BK2d5nmCvBgu3qsRc6IxSLNBvVEZQ"
            />
          </div>
        </div>
      </header>
      {/* TopNavBar End */}

      {/* Content Canvas Start */}
      <div className="pt-8 pb-12 px-4 sm:px-8 max-w-350 mx-auto">
        {/* Dashboard Header Start */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-(--primary) leading-tight">Dashboard Overview</h2>
            <p className="text-[#464553] mt-2 text-sm sm:text-base">Monitoring the pulse of your digital atelier today.</p>
          </div>
          <div className="flex items-center bg-white border border-[#C8C4D5]/20 rounded-lg p-1 flex-wrap">
            <button className="px-4 py-2 text-xs font-bold text-(--theme-text) bg-(--secondary) rounded-md uppercase tracking-widest whitespace-nowrap shrink-0">
              Oct 01 - Oct 31
            </button>
            <button className="px-4 py-2 text-xs font-medium text-[#464553] hover:bg-[#EEEEEC] transition-colors rounded-md uppercase tracking-widest flex items-center gap-1 whitespace-nowrap shrink-0">
              <IoCalendarOutline className="text-sm" /> Custom
            </button>
          </div>
        </div>
        {/* Dashboard Header End */}

        {/* Metric Cards Section Start */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {shopNestMetrics.map((metric) => {
            return (
              <div
                key={metric.id}
                className="bg-white hover:bg-(--secondary) p-6 rounded-xl border border-[#C8C4D5]/80 hover:border-[#3730A3]/30 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[#1F108E] bg-[#E2DFFF] p-2 rounded-lg text-lg">{metric.icon}</span>
                  <span
                    className={
                      metric.badgeType === "up"
                        ? "text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full"
                        : "text-xs font-bold text-zinc-500 bg-[#EEEEEC] px-2 py-1 rounded-full"
                    }
                  >
                    {metric.badge}
                  </span>
                </div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">{metric.label}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A1C1B]">{metric.value}</h3>
              </div>
            );
          })}
        </div>
        {/* Metric Cards Section End */}

        {/* Main Layout: Table + Sidebar Start */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders Table Section Start */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-(--primary)/20 overflow-hidden">
            <div className="px-6 py-5 border-b border-[#EEEEEC] flex items-center justify-between">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#1A1C1B]">Recent Orders</h4>
              <button className="text-xs font-bold text-(--theme-text) hover:underline cursor-pointer transition-all">VIEW ALL</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-160">
                <thead>
                  <tr className="bg-(--secondary)">
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">Order ID</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">Customer Name</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">Date</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">Amount</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">Status</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEEEEC]">
                  {shopNestRecentOrders.map((order) => {
                    return (
                      <tr key={order.id} className="hover:bg-[#F4F4F2] transition-colors">
                        <td className="px-6 py-4 text-xs font-bold text-(--theme-text)">{order.id}</td>
                        <td className="px-6 py-4 text-sm font-medium">{order.customer}</td>
                        <td className="px-6 py-4 text-sm text-zinc-500">{order.date}</td>
                        <td className="px-6 py-4 text-sm font-bold">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span
                            className={
                              order.status === "Processing"
                                ? "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700"
                                : order.status === "Shipped"
                                  ? "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700"
                                  : order.status === "Delivered"
                                    ? "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700"
                                    : "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-700"
                            }
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-xs font-bold text-(--theme-text) uppercase tracking-widest hover:opacity-70 transition-colors">
                            Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          {/* Recent Orders Table Section End */}

          {/* Top Products Side Section Start */}
          <div className="bg-white rounded-xl border border-(--primary)/20 p-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-(--primary-text) mb-6 border-b border-[#EEEEEC] pb-4">
              Top Performing Products
            </h4>
            <div className="space-y-6">
              {shopNestTopProducts.map((product) => {
                return (
                  <div key={product.id} className="flex items-center gap-4 group cursor-pointer">
                    <div className="relative h-14 w-14 rounded-lg overflow-hidden shrink-0 bg-[#F4F4F2]">
                      <img
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                        src={product.image}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-bold text-[#1A1C1B] truncate">{product.name}</h5>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">{product.meta}</p>
                    </div>
                    <div className="text-right">
                      {product.trend === "up" ? (
                        <FaArrowTrendUp className="text-emerald-500 text-lg" />
                      ) : product.trend === "down" ? (
                        <FaArrowTrendDown className="text-[#BA1A1A] text-lg" />
                      ) : (
                        <FaArrowRightLong className="text-zinc-400 text-lg" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="w-full mt-8 py-3 border border-[#C8C4D5]/20 rounded-lg text-xs font-bold text-(--secondary-text) uppercase tracking-widest bg-(--primary) hover:bg-(--secondary) hover:text-(--theme-text) transition-all p-2 cursor-pointer">
              Download Full Inventory Report
            </button>
          </div>
          {/* Top Products Side Section End */}
        </div>
        {/* Main Layout: Table + Sidebar End */}
      </div>
      {/* Content Canvas End */}
    </div>
  );
};

export default AdminDashboard;