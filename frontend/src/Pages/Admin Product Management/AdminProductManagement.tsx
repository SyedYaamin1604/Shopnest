import { Link } from "react-router-dom";
import { FaMagnifyingGlass, FaPlus, FaChevronDown, FaFilter, FaPenToSquare, FaTrashCan, FaChevronLeft, FaChevronRight, FaArrowTrendUp, FaChartLine, FaTriangleExclamation, FaSackDollar, FaClockRotateLeft, FaImages, FaCloudArrowUp } from "react-icons/fa6";
import { IoNotificationsOutline, IoSearchOutline } from "react-icons/io5";
import { HiOutlineDocumentArrowUp } from "react-icons/hi2";

const shopNestProducts = [
  {
    id: 1,
    name: "Atelier Indigo Tote",
    tag: "Limited Edition Release",
    sku: "SN-LBG-001",
    category: "Leather Goods",
    price: "PKR 24,500",
    stock: 42,
    stockPercent: 70,
    stockLevel: "healthy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzvY5PzbIGilgOTCbMwrcsPtTjjdeQRSwfkmQaqu44_wpV4CfDs0rBq3H_K87F1jplUqi12ShDo7U5RuVClexCtavkqOk7Y2-JQoDTOyLb0tXXYRfTObmenJEnWcEQffqc4WM-XIB9O4mQtStcZUlL6a5iCwmPVtDOgBqfFK1tnlnduOF2yl7RLFut45ED5bRDEZt-5x4Rr5jJIdDqZyzPt-ueRsXY07HcDEwJXIuwAT1TQUflSfCdTDbYCxwQsZVCZX_GGqTghBo",
    status: "active",
  },
  {
    id: 2,
    name: "E-Street Terra Vessel",
    tag: "Handcrafted Ceramic",
    sku: "SN-HDC-042",
    category: "Home Decor",
    price: "PKR 8,900",
    stock: 12,
    stockPercent: 20,
    stockLevel: "low",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0TbnWIEN66ZJquZs7AvDglNJJTeyA1jhvDTnxaiGHzf9ZmKeUSsYEZZuUiGI1h9RPGsCUfV_1nDrJ6HzMNRopgOCkppPGOZASlcAQQqvMEDtnCDNAPX5P-Mu4a5BLZkS2bJ-0ESIvvMjB6uxuAA5n4FeLNqNRq0gnLa4doy7KYql9il3MrWAbkYexECN2ii5JbM86XnneD5NlRoR_ZCyeOApooYHks9IcV_atDlYhnYnt-ijp_x5yg9BgDIyNnaQdNE-00-eA2tk",
    status: "active",
  },
  {
    id: 3,
    name: "Essential Silk-Cotton Tee",
    tag: "Sustainable Collection",
    sku: "SN-APP-119",
    category: "Apparel",
    price: "PKR 5,400",
    stock: 156,
    stockPercent: 90,
    stockLevel: "healthy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAPOUMIFyzdN6IfwlfZHa1991NBQkmy9xMj9jf0Vyfbo3bzzn3-bQaTol7BbwF2E0mu1oddfoEUPcv3zCZ3JxIaEcayE3FnKIeReWYoGgp5870F6JhHn68JA0nwLOEapN094XJQpxww0lMdhEddMgvfONysD_5PSpRTqT5arWznWvJKl7FyvmfwkKuNsl9xfaEFYN-RuOp_ZYv1g3fkhf3MIxLKa-Gn0muYenN3kpPLaz-PJUQazcZhNLqTX41GH2z0_Y_Les61RrY",
    status: "active",
  },
  {
    id: 4,
    name: "Monochrome Silk Scarf",
    tag: "Drafting",
    sku: "SN-ACC-902",
    category: "Accessories",
    price: "TBD",
    stock: 0,
    stockPercent: 0,
    stockLevel: "draft",
    image: "",
    status: "draft",
  },
];

const inventoryStats = [
  { id: 1, icon: <FaChartLine />, label: "Top Category", value: "Apparel", color: "text-(--primary)" },
  { id: 2, icon: <FaTriangleExclamation />, label: "Low Stock", value: "12 Items", color: "text-(--error)" },
  { id: 3, icon: <FaSackDollar />, label: "Asset Value", value: "PKR 4.2M", color: "text-(--primary)" },
  { id: 4, icon: <FaClockRotateLeft />, label: "Last Sync", value: "4m ago", color: "text-(--primary)" },
];

const AdminProductManagement = () => {
  return (
    <div className="min-h-screen bg-(--secondary)/40">
      {/* Top Navigation Bar Start */}
      <header className="sticky top-0 z-40 w-full h-18 bg-[#F9F9F7]/80 backdrop-blur-md border-b border-[#C8C4D5]/20 flex items-center justify-between px-4 sm:px-8 gap-5">
        <div className="flex items-center gap-4 w-full">
          <div className="relative group w-full">
            <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777584] text-sm" />
            <input
              className="bg-(--secondary) border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-[#3730A3] lg:w-full sm:w-64 transition-all outline-0"
              placeholder="Search orders, customers..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <button className="text-[#464553] hover:text-(--theme-text) transition-colors">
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
      {/* Top Navigation Bar End */}

      {/* Main Content Start */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* Header Actions Section Start */}
        <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 lg:mb-12">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-(--theme-text) tracking-tight leading-tight">Product Inventory</h1>
            <p className="text-gray-500 mt-1 text-base sm:text-lg">Manage, track and update your atelier's catalog.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <button className="flex items-center gap-2 px-5 h-12 bg-white hover:bg-(--secondary) cursor-pointer border border-gray-300 rounded-[10px] text-(--primary-text) font-medium transition-all duration-200 active:scale-95 whitespace-nowrap">
              <HiOutlineDocumentArrowUp className="text-lg" />
              Export CSV
            </button>
            <button className="flex items-center gap-2 px-5 h-12 bg-(--primary) text-(--secondary-text) rounded-[10px] font-medium hover:opacity-80 cursor-pointer transition-all duration-200 shadow-sm active:scale-95 whitespace-nowrap">
              <FaPlus className="text-sm" />
              Add Product
            </button>
          </div>
        </section>
        {/* Header Actions Section End */}

        {/* Filters & Data Table Section Start */}
        <section className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Table Controls */}
          <div className="p-4 sm:p-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 border-b border-gray-200">
            <div className="relative w-full sm:max-w-xs">
              <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-(--primary)/20 placeholder:text-gray-400"
                placeholder="Filter by Name or SKU..."
                type="text"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
              <div className="relative">
                <select className="appearance-none bg-gray-50 border border-gray-300 rounded-lg pl-4 pr-10 py-2.5 text-sm text-(--primary-text) cursor-pointer focus:outline-none focus:ring-1 focus:ring-(--primary)/20">
                  <option>All Categories</option>
                  <option>Apparel</option>
                  <option>Leather Goods</option>
                  <option>Home Decor</option>
                </select>
                <FaChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
              </div>
              <div className="relative">
                <select className="appearance-none bg-gray-50 border border-gray-300 rounded-lg pl-4 pr-10 py-2.5 text-sm text-(--primary-text) cursor-pointer focus:outline-none focus:ring-1 focus:ring-(--primary)/20">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Out of Stock</option>
                </select>
                <FaFilter className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-215">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500">Thumbnail</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500">Product Name</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500">SKU</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500">Category</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500">Price</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500 text-right">Total Stock</th>
                  <th className="px-6 py-4 font-medium text-[11px] tracking-widest uppercase text-gray-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {shopNestProducts.map((product) => {
                  return (
                    <tr
                      key={product.id}
                      className={product.status === "draft" ? "group hover:bg-gray-50 transition-colors duration-200 opacity-60" : "group hover:bg-gray-50 transition-colors duration-200"}
                    >
                      <td className="px-6 py-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center">
                          {product.image ? (
                            <img
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              src={product.image}
                            />
                          ) : (
                            <FaImages className="text-gray-400 text-lg" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="block font-bold text-(--primary-text) text-base">{product.name}</span>
                        {product.status === "draft" ? (
                          <span className="block text-[10px] text-(--warning) uppercase tracking-widest mt-0.5 font-medium">{product.tag}</span>
                        ) : (
                          <span className="block text-xs text-gray-500">{product.tag}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-500">{product.sku}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[11px] uppercase tracking-wider rounded-full whitespace-nowrap">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {product.price === "TBD" ? (
                          <span className="font-bold text-gray-400">TBD</span>
                        ) : (
                          <span className="font-bold text-(--theme-text)">{product.price}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex flex-col items-end">
                          <span className={product.stockLevel === "low" ? "font-bold text-(--error)" : "font-bold text-(--primary-text)"}>
                            {product.stock} Units
                          </span>
                          <div className="w-16 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className={product.stockLevel === "low" ? "h-full bg-(--error)" : "h-full bg-(--primary)"}
                              style={{ width: `${product.stockPercent}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        {product.status === "draft" ? (
                          <button className="p-2 text-gray-500 hover:text-(--primary) transition-colors duration-200">
                            <FaCloudArrowUp className="text-base" />
                          </button>
                        ) : (
                          <button className="p-2 text-gray-500 hover:text-(--primary) transition-colors duration-200">
                            <FaPenToSquare className="text-base" />
                          </button>
                        )}
                        <button className="p-2 text-gray-500 hover:text-(--error) transition-colors duration-200">
                          <FaTrashCan className="text-base" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 sm:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50">
            <p className="text-sm text-gray-500">
              Showing <span className="font-bold text-(--primary-text)">1 - 10</span> of 152 products
            </p>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-all duration-200 disabled:opacity-20" disabled>
                <FaChevronLeft className="text-sm" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-(--primary) text-(--secondary-text) font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-all duration-200">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-all duration-200">3</button>
              <span className="px-2 text-gray-400 hidden sm:inline">...</span>
              <button className="w-10 h-10 items-center justify-center rounded-lg hover:bg-gray-200 transition-all duration-200 hidden sm:flex">16</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-all duration-200">
                <FaChevronRight className="text-sm" />
              </button>
            </div>
          </div>
        </section>
        {/* Filters & Data Table Section End */}

        {/* Stats Overview Section Start */}
        <section className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7 bg-(--primary) text-(--secondary-text) p-6 sm:p-10 rounded-xl flex flex-col justify-between relative overflow-hidden">
            <div className="z-10">
              <h3 className="text-xs uppercase tracking-[0.2em] opacity-80 mb-4">Inventory Health</h3>
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="text-5xl sm:text-6xl font-bold">84%</span>
                <span className="text-(--secondary-text)/90 font-bold flex items-center gap-1">
                  <FaArrowTrendUp className="text-sm" /> +3.2%
                </span>
              </div>
              <p className="mt-6 text-(--secondary-text)/80 max-w-sm">
                Inventory turnover is currently outperforming previous quarter benchmarks. 14 items are recommended for restock.
              </p>
            </div>
            <div className="z-10 mt-8 lg:mt-12 flex flex-wrap gap-4">
              <Link
                to={"/admin/inventory-health"}
                className="bg-white text-(--primary) px-6 py-3 rounded-lg font-bold text-sm hover:bg-gray-100 transition-all duration-200"
              >
                View Health Report
              </Link>
              <button className="bg-white/10 border border-white/20 text-(--secondary-text) px-6 py-3 rounded-lg font-bold text-sm hover:bg-white/20 transition-all duration-200">
                Restock List
              </button>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[40%] w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {inventoryStats.map((stat) => {
              return (
                <div key={stat.id} className="bg-gray-100 p-5 sm:p-6 rounded-xl flex flex-col justify-between border border-gray-200">
                  <span className={`${stat.color} text-xl`}>{stat.icon}</span>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-gray-500">{stat.label}</p>
                    <p className="text-xl sm:text-2xl font-bold mt-1 text-(--primary-text)">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        {/* Stats Overview Section End */}
      </main>
      {/* Main Content End */}
    </div>
  );
};

export default AdminProductManagement;