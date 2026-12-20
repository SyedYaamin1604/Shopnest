import { useState } from "react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";
import { IoSend } from "react-icons/io5";

const quickLinks = ["New Arrivals", "Top Sellers", "Exclusive Deals", "Gift Cards"];
const customerLinks = ["Shipping Policy", "Returns & Refunds", "Order Tracking", "FAQ"];

const socialLinks = [
  { icon: <FaFacebookF />, href: "#" },
  { icon: <FaInstagram />, href: "#" },
  { icon: <FaXTwitter />, href: "#" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-(--secondary) border-t border-gray-200 pt-12">
      <div className="max-w-6xl mx-auto px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand Column */}
          <div>
            <h2 className="text-xl font-bold text-(--theme-text) mb-3 tracking-tight">
              ShopNest
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-5 max-w-52.5">
              ShopNest Pakistan brings you the finest selection of global and local brands with a commitment to quality and service excellence.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg border border-(--primary) bg-(--secondary) flex items-center justify-center text-(--theme-text) hover:bg-(--primary) hover:text-(--secondary-text) transition-all duration-200 text-sm"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-(--primary-text) uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-(--theme-text) transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs font-bold text-(--primary-text) uppercase tracking-widest mb-4">
              Customer Service
            </h4>
            <ul className="space-y-3">
              {customerLinks.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-(--theme-text) transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold text-(--primary-text) uppercase tracking-widest mb-4">
              Stay Updated
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Subscribe to get the latest offers and collection drops.
            </p>
            <div className="flex rounded-lg overflow-hidden border border-gray-200 bg-white focus-within:border-(--theme-text) transition-colors duration-200 w-fit">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-3 py-2.5 text-sm text-gray-700 bg-transparent outline-none placeholder-gray-400"
              />
              <button className="px-3 py-2.5 bg-(--primary) text-white flex items-center justify-center hover:bg-blue-800 transition-colors duration-200">
                <IoSend size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-(--primary-text)/60">
            © 2024 ShopNest Pakistan. All rights reserved.
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-(--primary-text)/60 uppercase tracking-wide mr-1">
              Payments Accepted
            </span>

            {/* VISA */}
            <span className="flex items-center gap-1 bg-(--primary) text-white rounded px-2 py-0.5 text-xs font-bold">
              <FaCcVisa size={18} />
              <span>VISA</span>
            </span>

            {/* MasterCard */}
            <span className="flex items-center gap-1 bg-white border border-gray-300 text-(--primary-text)/70 rounded px-2 py-0.5 text-xs font-bold">
              <FaCcMastercard size={18} className="text-red-600" />
              <span>MasterCard</span>
            </span>

            {/* PayPal */}
            <span className="flex items-center gap-1 bg-(--primary) text-(--secondary-text) rounded px-2 py-0.5 text-xs font-bold">
              <FaCcPaypal size={18} />
              <span>PayPal</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;