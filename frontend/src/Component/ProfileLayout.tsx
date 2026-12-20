import { useState } from "react";
import { FaBoxOpen, FaHeart, FaUser } from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { Outlet, Link } from "react-router-dom";

const ProfileLayout = () => {
  const [activeLink, setActiveLink] = useState("My Profile");

  const profileLinks = [
    {
      icon: <FaUser />,
      title: "My Profile",
      link: "/profile",
    },
    {
      icon: <FaBoxOpen />,
      title: "Order History",
      link: "/profile/orders",
    },
    {
      icon: <FaHeart />,
      title: "Wishlist",
      link: "/profile/wishlist",
    },
    {
      icon: <FaGear />,
      title: "Settings",
      link: "/profile/settings",
    },
  ];

  return (
    <div className="bg-background min-h-screen font-body text-on-surface">
      {/* Main Content Container Start */}
      <main className="mt-4 md:mt-12 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-4 md:gap-12">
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
            {profileLinks.map((profile, index) => {
              return (
                <Link
                  to={profile.link}
                  key={index}
                  onClick={() => setActiveLink(profile.title)}
                  className={
                    activeLink === profile.title
                      ? "flex items-center gap-2 bg-[#1F108E] text-white font-bold px-3 py-2.5 rounded-lg whitespace-nowrap text-xs justify-center shadow-sm"
                      : "flex items-center gap-2 bg-white border border-outline-variant/40 text-zinc-500 px-3 py-2.5 rounded-lg whitespace-nowrap text-xs justify-center transition-colors"
                  }
                >
                  <span className="text-sm">{profile.icon}</span>
                  <span>{profile.title}</span>
                </Link>
              );
            })}
          </nav>
          {/* Mobile Tab Nav End */}
        </div>
        {/* Mobile Profile Card End */}

        {/* Side Nav Bar Start */}
        <aside className="hidden md:flex h-full w-64 bg-[#F4F4F2] rounded-r-xl p-6 flex-col gap-2 shrink-0">
          <div className="mb-8 px-4">
            <h3 className="font-bold text-[#1F108E] text-lg">Sarah Ahmed</h3>
            <p className="text-zinc-500 text-sm">Member since 2023</p>
          </div>
          <nav className="flex flex-col gap-2">
            {profileLinks.map((profile, index) => {
              return (
                <Link
                  to={profile.link}
                  key={index}
                  onClick={() => setActiveLink(profile.title)}
                  className={
                    activeLink === profile.title
                      ? "flex items-center gap-3 bg-white text-[#1F108E] font-bold px-4 py-3 rounded-lg shadow-sm"
                      : "flex items-center gap-3 text-zinc-500 hover:text-[#3730A3] px-4 py-3 transition-colors"
                  }
                >
                  <span className="text-lg">{profile.icon}</span>
                  <span>{profile.title}</span>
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

export default ProfileLayout;