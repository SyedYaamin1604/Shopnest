import { FaUserPlus, FaFileArrowDown, FaArrowTrendUp, FaPenToSquare, FaKey, FaBan } from "react-icons/fa6";
import { IoNotificationsOutline, IoSearchOutline } from "react-icons/io5";

const shopNestUsers = [
  {
    id: "SN-9042",
    name: "Zahra Mansoor",
    email: "zahra.m@example.pk",
    role: "Customer",
    memberSince: "Oct 12, 2023",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcnFudmdpPNMXDTx96M0j92HeKHRgF4kOels0GZKYq0xa9Utrah_rb-HO9nAo-ju4CmlR9uzbsTRI3AN12zyP4AuZEwenQtTikcSAZ_SmaPHKkDrPG07xTxa59txAzwaLFXnJzk7guSlZPMN1QIXGcswjuxFZSX8qrd4LuZLZ-FQJCuBYueIyVrJSTzw0tEbYegYgEaHQ5P5eRSv53JoYeZtHrZ99DZiIpTv7vz8xiiIFpHnl6hCKBTxwn1ZBXAyskKG62L2f5lXI",
  },
  {
    id: "SN-7721",
    name: "Bilal Ahmed",
    email: "b.ahmed@shopnest.pk",
    role: "Moderator",
    memberSince: "Jan 05, 2024",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBm6E4hlmUoRxw1uaWhzpjqyADDBuA3iqtuyumP99TP_wrJucjK5cKbBEclmQKrYbzZRGNVCXZnawyEh0XIRhPKT2k-RxDYru2xRFhmV40djUo8--ab7AmKzFI6CfBZY2sIBwz6PtkXfyLDftAeAQyoMV5MLCQTLDrcpSrJuhhc-Yvs7n21bK04kzKrBS9YLQMADir-K11rC-8siqNsEA8I1VAA-xFE4Um0VuXzB7mowiqtwNDdMf2myZ4vLQUPOdro2cpItvKs6Os",
  },
  {
    id: "SN-8839",
    name: "Hira Khan",
    email: "hira.khan@personal.me",
    role: "Premium",
    memberSince: "Nov 22, 2023",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx7BEuAPO9NQfxtgS5OGapVm64twILzwXmkEYda8tCbUo81t31kVaiNQWmP38oC1oI9cOjfW8dxsgWdS-Ofz3v3eYpmj2ZOnZHEzeenAtyDN25GUWNDdZ0aVEu-76R-_1OZgRfqJ3Th_Dp_O7I9DaoDib6hZJtlwe6MVG8WuYLSrrGe9H674Y3FWnQWTt7rmUYsAZN1YtUxyelCq3e7hcbupyq8hcv1XPkd3MnjX73BTI08UyQubZb7Y9AaV-Gm9Pm3odDaljO7-Q",
  },
  {
    id: "SN-1202",
    name: "Asad Ali",
    email: "asad.ali@corporate.com.pk",
    role: "Customer",
    memberSince: "Feb 14, 2024",
    avatar: "",
  },
];

const shopNestStats = [
  { label: "Total Users", value: "12,842", note: "+12% this month", icon: <FaArrowTrendUp />, highlight: false },
  { label: "Active Now", value: "843", note: "Real-time session count", icon: null, highlight: false },
  { label: "Avg Purchase", value: "PKR 14.5k", note: "Customer Lifetime Value", icon: null, highlight: false },
  { label: "New Signups", value: "24", note: "Past 24 hours", icon: null, highlight: true },
];

const shopNestRoleFilters = ["All Roles", "Administrators", "Customers", "Moderators"];

const AdminUserManagement = () => {
  return (
    <div className="w-full bg-(--secondary)/40 min-h-screen">
      {/* Top Bar Section Start */}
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
      {/* Top Bar Section End */}

      {/* Main Content Section Start */}
      <main className="w-full px-4 sm:px-8 py-8">
        {/* Editorial Header Section Start */}
        <section className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-(--theme-text) mb-3">
              User Ecosystem
            </h1>
            <p className="text-sm sm:text-base text-(--primary-text) opacity-70 leading-relaxed">
              Manage your global community of customers and collaborators. Monitor activity, adjust permissions, and
              maintain the integrity of the ShopNest platform from a centralized command center.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full">
            <button className="px-5 py-3 rounded-[10px] font-medium text-(--theme-text) bg-white border border-gray-300 hover:bg-(--secondary) transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer">
              <FaFileArrowDown />
              Export CSV
            </button>
            <button className="px-5 py-3 rounded-[10px] font-medium bg-(--primary) text-(--secondary-text) hover:opacity-90 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer">
              <FaUserPlus />
              Register New User
            </button>
          </div>
        </section>
        {/* Editorial Header Section End */}

        {/* Stats Overview Section Start */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {shopNestStats.map((stat) => {
            return (
              <div
                key={stat.label}
                className="bg-white hover:bg-(--secondary) p-6 rounded-xl border border-gray-300 hover:border-(--theme-text)/40 cursor-pointer flex flex-col"
              >
                <span className="text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60 mb-2">
                  {stat.label}
                </span>
                <span className="text-3xl sm:text-4xl font-bold text-(--theme-text)">{stat.value}</span>
                {stat.icon ? (
                  <span className="text-sm text-(--success) mt-2 flex items-center gap-1">
                    {stat.icon} {stat.note}
                  </span>
                ) : (
                  <span className="text-sm text-(--primary-text) opacity-60 mt-2">{stat.note}</span>
                )}
              </div>
            );
          })}
        </section>
        {/* Stats Overview Section End */}

        {/* User Management Table Section Start */}
        <section className="bg-white rounded-2xl border border-gray-300 overflow-hidden">
          <div className="p-6 border-b border-gray-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-xl font-bold text-(--primary-text)">Registry</h2>
            <div className="flex flex-wrap gap-2">
              {shopNestRoleFilters.map((filter, index) => {
                return (
                  <button
                    key={filter}
                    className={
                      index === 0
                        ? "px-4 py-2 text-sm font-medium bg-(--primary) text-(--secondary-text) rounded-full whitespace-nowrap shrink-0"
                        : "px-4 py-2 text-sm font-medium text-(--primary-text) opacity-70 hover:opacity-100 hover:bg-(--secondary) rounded-full transition-all whitespace-nowrap shrink-0"
                    }
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-180">
              <thead>
                <tr className="bg-(--secondary)">
                  <th className="px-6 sm:px-8 py-4 text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60">
                    Avatar &amp; Name
                  </th>
                  <th className="px-6 sm:px-8 py-4 text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60">
                    Contact Email
                  </th>
                  <th className="px-6 sm:px-8 py-4 text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60">
                    Role
                  </th>
                  <th className="px-6 sm:px-8 py-4 text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60">
                    Member Since
                  </th>
                  <th className="px-6 sm:px-8 py-4 text-xs font-bold tracking-widest uppercase text-(--primary-text) opacity-60 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {shopNestUsers.map((user) => {
                  return (
                    <tr key={user.id} className="hover:bg-(--secondary) transition-all group">
                      <td className="px-6 sm:px-8 py-5">
                        <div className="flex items-center gap-4">
                          {user.avatar ? (
                            <img
                              className="w-12 h-12 rounded-full object-cover border border-gray-300 shrink-0"
                              src={user.avatar}
                              alt={user.name}
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-(--secondary) border border-gray-300 flex items-center justify-center font-bold text-(--theme-text) shrink-0">
                              {user.name
                                .split(" ")
                                .map((part) => {
                                  return part[0];
                                })
                                .join("")}
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-(--primary-text) whitespace-nowrap">{user.name}</p>
                            <p className="text-xs text-(--primary-text) opacity-60 uppercase tracking-widest">
                              ID: {user.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 sm:px-8 py-5 text-sm text-(--primary-text) opacity-70 whitespace-nowrap">
                        {user.email}
                      </td>
                      <td className="px-6 sm:px-8 py-5">
                        <span
                          className={
                            user.role === "Moderator"
                              ? "px-3 py-1 bg-(--theme-text)/10 text-(--theme-text) rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap"
                              : user.role === "Premium"
                                ? "px-3 py-1 bg-(--warning)/10 text-(--warning) rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap"
                                : "px-3 py-1 bg-(--secondary) text-(--primary-text) opacity-70 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap"
                          }
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 sm:px-8 py-5 text-sm text-(--primary-text) opacity-70 whitespace-nowrap">
                        {user.memberSince}
                      </td>
                      <td className="px-6 sm:px-8 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            className="p-2 text-(--primary-text) opacity-60 hover:opacity-100 hover:text-(--theme-text) hover:bg-(--secondary) rounded-lg transition-all"
                            title="Edit Profile"
                          >
                            <FaPenToSquare className="text-base" />
                          </button>
                          <button
                            className="p-2 text-(--primary-text) opacity-60 hover:opacity-100 hover:text-(--theme-text) hover:bg-(--secondary) rounded-lg transition-all"
                            title="Reset Password"
                          >
                            <FaKey className="text-base" />
                          </button>
                          <button
                            className="p-2 text-(--primary-text) opacity-60 hover:opacity-100 hover:text-(--error) hover:bg-(--error)/10 rounded-lg transition-all"
                            title="Deactivate"
                          >
                            <FaBan className="text-base" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-6 bg-(--secondary) flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-(--primary-text) opacity-70">Showing 4 of 12,842 users</p>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-white rounded-lg border border-gray-300 text-(--primary-text) opacity-50 cursor-not-allowed"
                disabled
              >
                Previous
              </button>
              <button className="px-4 py-2 bg-(--primary) text-(--secondary-text) rounded-lg hover:opacity-90 transition-all cursor-pointer">
                Next
              </button>
            </div>
          </div>
        </section>
        {/* User Management Table Section End */}
      </main>
      {/* Main Content Section End */}
    </div>
  );
}

export default AdminUserManagement;