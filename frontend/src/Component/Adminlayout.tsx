import { useState } from "react";
import { FaBoxOpen, FaHeart, FaUser } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => {
  const [activeLink, setActiveLink] = useState("My Profile");

  const adminLinks = [
    {
      icon: <FaUser />,
      title: "Dashboard",
      link: "/admin",
    },
    {
      icon: <FaBoxOpen />,
      title: "Orders",
      link: "/admin/order-management",
    },
    {
      icon: <FaHeart />,
      title: "Products",
      link: "/admin/product-management",
    },
    {
      icon: <FaGear />,
      title: "Users",
      link: "/admin/user-management",
    },
    {
      icon: <FaGear />,
      title: "Support",
      link: "/admin/support-console",
    },
  ];

  return (
    <div className="bg-background min-h-screen font-body text-on-surface">
      {/* Main Content Container Start */}
      <main className="max-w-8xl mx-auto min-h-screen flex flex-col md:flex-row">
        {/* Mobile Profile Card Start */}
        <div className="flex md:hidden flex-col bg-[#F4F4F2] rounded-xl p-4 mb-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1F108E] shrink-0 shadow-sm">
              <FaUser className="text-lg" />
            </div>
            <div>
              <h3 className="font-bold text-[#1F108E] text-base leading-tight">My Account</h3>
              <p className="text-zinc-500 text-xs">Manage your profile & orders</p>
            </div>
          </div>

          {/* Mobile Tab Nav Start */}
          <nav className="grid grid-cols-2 gap-2">
            {adminLinks.map((admin, index) => {
              return (
                <Link
                  to={admin.link}
                  key={index}
                  onClick={() => setActiveLink(admin.title)}
                  className={
                    activeLink === admin.title
                      ? "flex items-center gap-2 bg-[#1F108E] text-white font-bold px-3 py-2.5 rounded-lg whitespace-nowrap text-xs justify-center shadow-sm"
                      : "flex items-center gap-2 bg-white border border-outline-variant/40 text-zinc-500 px-3 py-2.5 rounded-lg whitespace-nowrap text-xs justify-center transition-colors"
                  }
                >
                  <span className="text-sm">{admin.icon}</span>
                  <span>{admin.title}</span>
                </Link>
              );
            })}
          </nav>
          {/* Mobile Tab Nav End */}
        </div>
        {/* Mobile Profile Card End */}

        {/* Side Nav Bar Start */}
        <aside className="hidden md:flex w-64 min-h-screen self-stretch bg-[#F4F4F2] p-6 flex-col gap-2 shrink-0">
          <div className="mb-8 px-4">
            <h3 className="font-bold text-(--theme-text) text-lg">ShopNest</h3>
            <p className="text-zinc-500 text-sm">Admin Console</p>
          </div>
          <nav className="flex flex-col gap-2">
            {adminLinks.map((admin, index) => {
              return (
                <Link
                  to={admin.link}
                  key={index}
                  onClick={() => setActiveLink(admin.title)}
                  className={
                    activeLink === admin.title
                      ? "flex items-center gap-3 bg-white text-[#1F108E] font-bold px-4 py-3 rounded-lg shadow-sm"
                      : "flex items-center gap-3 text-zinc-500 hover:text-[#3730A3] px-4 py-3 transition-colors"
                  }
                >
                  <span className="text-lg">{admin.icon}</span>
                  <span>{admin.title}</span>
                </Link>
              );
            })}
          </nav>
        </aside>
        {/* Side Nav Bar End */}

        {/* Profile Content Start */}
        <section className="grow min-w-0">
          <Outlet />
        </section>
        {/* Profile Content End */}
      </main>
      {/* Main Content Container End */}
    </div>
  );
};

export default AdminLayout;