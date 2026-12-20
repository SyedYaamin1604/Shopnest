import { useState } from "react";
import Logo from "../assets/Logo.png";
import { Link } from "react-router-dom";
import { IoSearchSharp, IoCloseSharp } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { RiShoppingBag3Line, RiMenuLine, RiCloseLine } from "react-icons/ri";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeLink, setActiveLink] = useState("/");

  const user = null;
  const cartCount = 3;
  const wishlistCount = 1;

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "Categories", path: "/categories" },
    { label: "Offers", path: "/offers" },
  ];

  return (
    <>
      {/* ── Navbar ── */}
      <div className="relative z-50 flex justify-between items-center h-16 border-b border-(--secondary)/90 px-4 sm:px-6 lg:px-10 bg-white">
        {/* Left */}
        <div className="flex items-center gap-6">
          <button
            className="lg:hidden text-2xl p-1.5 rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <RiCloseLine /> : <RiMenuLine />}
          </button>

          <Link to="/">
            <img
              src={Logo}
              alt="ShopNest"
              className="w-36 h-10 object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setActiveLink(link.path)}
                className={`text-[15px] font-medium transition-colors relative group ${
                  activeLink === link.path
                    ? "text-(--theme-text)"
                    : "text-(--primary-text)/70 hover:text-(--theme-text)"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-(--primary) transition-all duration-200
          ${activeLink === link.path ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="text-xl p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <IoSearchSharp />
          </button>

          {/* Wishlist */}
          <Link
            to="/profile/wishlist"
            className="relative text-xl p-2 hover:bg-gray-100 rounded-full transition-colors"
            onClick={()=> setActiveLink("none")}
          >
            <FaRegHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-(--salered) text-(--secondary-text) text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount > 9 ? "9+" : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-xl p-2 hover:bg-gray-100 rounded-full transition-colors"
            onClick={()=> setActiveLink("none")}
          >
            <RiShoppingBag3Line />
            <span className="absolute -top-0.5 -right-0.5 bg-(--salered) text-(--secondary-text) text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>

          {/* Auth */}
          {/* {user ? (
            <Link to="/profile" className="ml-1">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-200 hover:ring-black transition-all"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-black text-white text-xs font-semibold flex items-center justify-center">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </Link>
          ) : (
            <Link
              to="/login"
              className="ml-1 hidden sm:block px-4 py-1.5 bg-black hover:bg-gray-800 text-white font-medium rounded-sm text-sm transition-colors"
            >
              Sign in
            </Link>
          )} */}
          <Link
            to="/login"
            className="ml-1 hidden lg:block px-4 py-1.5 bg-(--primary) hover:opacity-80 text-(--secondary-text) font-medium rounded-sm text-sm transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileMenuOpen && (
        <div className="lg:hidden z-40 bg-(--secondary) border-b border-gray-200 px-4 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => {
                setActiveLink(link.path);
                setMobileMenuOpen(false);
              }}
              className={`block text-[15px] font-medium py-2.5 border-b border-gray-100 last:border-0 transition-colors
      ${
        activeLink === link.path
          ? "text-var(--primary)"
          : "text-gray-700 hover:text-black"
      }`}
            >
              {link.label}
            </Link>
          ))}
          {!user && (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-2 mb-1 text-center px-4 py-2 bg-(--primary) text-(--secondary-text) font-medium rounded-sm text-sm"
            >
              Sign in
            </Link>
          )}
        </div>
      )}

      {/* ── Search Overlay ── */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-100 bg-black/40 flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-(--secondary) rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
              <IoSearchSharp className="text-xl text-(--primary-text)/70 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, products..."
                className="flex-1 text-[15px] outline-none placeholder-gray-400"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xl text-gray-400 hover:text-black transition-colors"
              >
                <IoCloseSharp />
              </button>
            </div>

            {/* Quick links */}
            <div className="px-4 py-3">
              <p className="text-[11px] text-gray-400 uppercase font-semibold tracking-wide mb-2">
                Quick links
              </p>
              <div className="flex flex-wrap gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setSearchOpen(false)}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[13px] rounded-full transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
