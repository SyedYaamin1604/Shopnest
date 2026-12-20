import {FaArrowTrendUp, FaFilter, FaDownload, FaEye, FaChevronLeft, FaChevronRight, FaListCheck } from "react-icons/fa6";
import { IoNotificationsOutline, IoSearchOutline, IoTimeOutline } from "react-icons/io5";
import { MdPayments, MdHub } from "react-icons/md";

const shopNestMetrics = [
  {
    label: "Total Orders Today",
    value: "1,284",
    change: "+12%",
    changeColor: "text-(--success)",
    icon: <FaArrowTrendUp />,
    iconBg: "bg-(--primary)/5",
    iconColor: "text-(--primary)",
  },
  {
    label: "Pending Shipments",
    value: "43",
    change: "Critical: 5",
    changeColor: "text-gray-400",
    icon: <IoTimeOutline />,
    iconBg: "bg-(--error)/5",
    iconColor: "text-(--error)",
  },
  {
    label: "Revenue",
    value: "PKR 842.5k",
    change: "+8.4%",
    changeColor: "text-(--success)",
    icon: <MdPayments />,
    iconBg: "bg-(--theme-text)/5",
    iconColor: "text-(--theme-text)",
  },
];

const shopNestOrders = [
  {
    id: "#ORD-9421",
    initials: "AH",
    name: "Ahmed Hassan",
    customerId: "ID: 1042-US",
    date: "Oct 14, 2023",
    amount: "PKR 14,500",
    status: "PENDING",
    statusColor: "bg-orange-100 text-orange-700",
  },
  {
    id: "#ORD-9418",
    initials: "ZA",
    name: "Zainab Abbas",
    customerId: "ID: 2195-PK",
    date: "Oct 14, 2023",
    amount: "PKR 8,200",
    status: "PROCESSING",
    statusColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "#ORD-9399",
    initials: "MK",
    name: "M. Khan",
    customerId: "ID: 8821-PK",
    date: "Oct 13, 2023",
    amount: "PKR 42,000",
    status: "SHIPPED",
    statusColor: "bg-purple-100 text-purple-700",
  },
  {
    id: "#ORD-9382",
    initials: "SF",
    name: "Sara Fatima",
    customerId: "ID: 3032-PK",
    date: "Oct 13, 2023",
    amount: "PKR 3,500",
    status: "DELIVERED",
    statusColor: "bg-emerald-100 text-emerald-700",
  },
];

const shopNestLogisticsQueue = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlW3dLUhdNYu3nJw3RBqk7ZaLmUGbtSCJp4P_TyITEyeHqfLt7X9iqhzbqR5b7lpe5CD5bvfOgycknY22xNVaZqbmYkAo5DLq9Dj5TXIpnR1EUMqiZBNYrU2U8VJ1yU_ejsUzHn9NquldiigASPB3601ULqPXQu0SWHt1RWygE6EtEOidEwV87IzHp3qVKgmGsfWEd-whyK2qgAKcdlPU227kOBROuuLWrqfAv01oNwVLxMJ9zF3PLGiubxLKMHJpiUhliqt2MQBI",
    title: "Chronos Edition One - Obsidian",
    sku: "SKU: CHRO-001 | Order #ORD-9421",
    qty: "Quantity: 1",
    priority: "Priority Pack",
    priorityColor: "text-orange-600",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzeBkuHyJ1gIBlqeCnnAQ9MhYWnZUol9SKeUX10UD50YFYlePVNhsaDk5V9pbLZooO2Msf2D0cRnRwCxFj4Gpf2XUc7tyzXmFKR0mH9WwllAMr66m3ciMIiea58YZhs44HCai-8a6YrmQrtS-7tj-3av4fbxma3JpUrF9A6ENodbRwfFJSmOxHTJ6R1fkDfDASIK0dAcf-XPJtVaHDwMD2UNtbq_7KD4ehBoEUtzQ4CKiokV6eNBxflR-CkQo7sjjncRP3FSWIrhg",
    title: "Artisan Sculptural Vase Set",
    sku: "SKU: ART-VSE | Order #ORD-9418",
    qty: "Quantity: 2",
    priority: "Standard Pack",
    priorityColor: "text-gray-400",
  },
];

const AdminOrderManagement = () => {
  return (
    <main className="w-full min-h-screen bg-(--secondary)/30">

      {/* Top Navbar Start */}
      <header className="sticky top-0 z-40 w-full h-18 bg-(--secondary)/30 backdrop-blur-md border-b border-[#C8C4D5]/20 flex items-center justify-between px-4 sm:px-8 gap-5">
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
      {/* Top Navbar End */}

      {/* Page Content Start */}
      <div className="p-4 sm:p-6 lg:p-8 space-y-8 lg:space-y-10">

        {/* Summary Bar Start */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {shopNestMetrics.map((metric) => {
            return (
              <div key={metric.label} className="bg-white hover:bg-(--secondary) p-5 sm:p-6 rounded-xl shadow-sm border border-gray-300 hover:border-(--primary)/30 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-gray-400">{metric.label}</span>
                  <div className={`p-2 rounded-full ${metric.iconBg} ${metric.iconColor} text-sm`}>
                    {metric.icon}
                  </div>
                </div>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h2 className="text-2xl sm:text-3xl font-bold text-(--primary-text)">{metric.value}</h2>
                  <span className={`text-xs font-medium ${metric.changeColor} whitespace-nowrap`}>{metric.change}</span>
                </div>
              </div>
            );
          })}
        </section>
        {/* Summary Bar End */}

        {/* Order Table Section Start */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-(--theme-text)">Recent Orders</h3>
              <p className="text-gray-500 text-sm">Manage and fulfill active customer purchases.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-all whitespace-nowrap shrink-0">
                <FaFilter className="text-xs" />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-all whitespace-nowrap shrink-0">
                <FaDownload className="text-xs" />
                Export
              </button>
            </div>
          </div>

          {/* Table Start */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-300">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse min-w-180">
                <thead>
                  <tr className="bg-(--secondary)">
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400">Order ID</th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400">Customer</th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400">Date</th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400">Total Amount</th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400">Status</th>
                    <th className="px-6 py-4 text-[10px] font-semibold tracking-widest uppercase text-gray-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {shopNestOrders.map((order) => {
                    return (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                        <td className="px-6 py-5">
                          <span className="font-medium text-sm text-(--theme-text)">{order.id}</span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-(--theme-text) shrink-0">
                              {order.initials}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-(--primary-text) whitespace-nowrap">{order.name}</p>
                              <p className="text-xs text-gray-400">{order.customerId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-gray-500 whitespace-nowrap">{order.date}</td>
                        <td className="px-6 py-5 text-sm font-bold text-(--primary-text) whitespace-nowrap">{order.amount}</td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${order.statusColor} whitespace-nowrap`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="p-2 text-gray-400 hover:text-(--primary) transition-colors">
                            <FaEye className="text-sm" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer Start */}
            <div className="px-6 py-4 bg-gray-50 flex flex-col sm:flex-row gap-3 justify-between items-center border-t border-gray-200">
              <span className="text-xs text-gray-500">Showing 1-4 of 1,284 orders</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg bg-white border border-gray-300 text-gray-400 disabled:opacity-50" disabled>
                  <FaChevronLeft className="text-sm" />
                </button>
                <button className="p-2 rounded-lg bg-white border border-gray-300 text-gray-500 hover:text-(--primary) transition-colors">
                  <FaChevronRight className="text-sm" />
                </button>
              </div>
            </div>
            {/* Pagination Footer End */}
          </div>
          {/* Table End */}
        </section>
        {/* Order Table Section End */}

        {/* Bottom Contextual Section Start */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">

          {/* Fulfillment Queue Start */}
          <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-xl shadow-sm borderborder-gray-300 space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-lg text-(--primary-text)">Next in Logistics Queue</h4>
              <a className="text-xs font-bold text-(--theme-text) uppercase tracking-widest" href="#">Go to Warehouse</a>
            </div>
            <div className="space-y-4">
              {shopNestLogisticsQueue.map((item) => {
                return (
                  <div key={item.sku} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <img className="w-full h-full object-cover" alt={item.title} src={item.image} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-(--primary-text) group-hover:text-(--primary) transition-colors truncate">{item.title}</p>
                      <p className="text-xs text-gray-400 truncate">{item.sku}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="text-xs font-bold text-(--primary-text)">{item.qty}</p>
                      <p className={`text-[10px] font-bold uppercase tracking-tighter ${item.priorityColor}`}>{item.priority}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Fulfillment Queue End */}

          {/* Service Status Card Start */}
          <div className="bg-(--primary) text-(--secondary-text) p-6 sm:p-8 rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="relative z-10 space-y-4">
              <MdHub className="text-4xl opacity-50" />
              <h4 className="text-xl font-bold leading-tight">Order Service Integration Active</h4>
              <p className="text-(--secondary-text)/70 text-sm leading-relaxed">System syncing with Cart Service in real-time. 25 protocols established for secure checkout routing.</p>
            </div>
            <div className="relative z-10 mt-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-(--secondary-text)/60">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                API Status: Operational
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-(--secondary-text)/60">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                Database Latency: 24ms
              </div>
              <button className="w-full py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg text-xs font-bold uppercase tracking-widest mt-2 border border-white/10">
                System Health
              </button>
            </div>
          </div>
          {/* Service Status Card End */}

        </section>
        {/* Bottom Contextual Section End */}

      </div>
      {/* Page Content End */}

      {/* Floating Action Button Start */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50">
        <button className="h-14 w-14 rounded-full bg-(--primary) text-(--secondary-text) shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center">
          <FaListCheck className="text-lg" />
        </button>
      </div>
      {/* Floating Action Button End */}

    </main>
  );
};

export default AdminOrderManagement;