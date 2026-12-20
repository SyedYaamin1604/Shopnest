import {
  FaPenToSquare,
  FaAward,
  FaTruck,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const shopNestAccountInfo = [
  { id: 1, label: "Legal Name", value: "Sarah Ahmed" },
  { id: 2, label: "Email Identity", value: "sarah.a@digitalatelier.com" },
  { id: 3, label: "Contact Phone", value: "+92 300 1234567" },
  { id: 4, label: "Location", value: "Karachi, Pakistan" },
];

const shopNestRecentlyViewed = [
  {
    id: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcUR-EkTms0IvfkGEQq_yDn743l5QTqh9A02ZenSInYqElOLn2nxr_LlzY6i30AR3kKbQkrv_3RPlvAsbwE3m0p22UDTE9IUq-1lkHiOTOWOJOLEw0VmXQw_nOs1IMzjE3dHS-6daQRSHCZ-KLb92EE4S7vvrkLUWuf3OVVKc0E4aWhMChc02evbwnUqibVZatB5zeFqivBZAjYrhrmyflriZ6zsEmmWtDj5Q7p6Khh_iF8pxAlOcTSKrzBl7DBb8Qk8Cky6Mxq-U",
    alt: "Indigo Craft Tote",
    category: "Accessories",
    name: "Indigo Craft Tote",
    price: "PKR 18,500",
  },
  {
    id: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJxVCWCKlwZcjQBxp3osZIMhEGwpy5wYKzSjcTJ2Tq4bvByQoIk-pbTNfAW7C9Urr-3eA7Y_QwyM2gJq30t4AySfC6xqYvmsb5idk4Bt3sezzlv5s5sEK1_nHza-z_5ciA2-b83RVFT8AiHCqmty63m4uEGY71VUSJimPyEgq3EzTr5fZn0dPpYHwHmXBnwTLw-lZyVbtffsQEWgsNNTk0r1AI581y2PobN-iT1JIRBYmExBEGd3RMTSuj3HKKtg8ZOdNfrYwgtgA",
    alt: "Atelier Ceramic Set",
    category: "Lifestyle",
    name: "Atelier Ceramic Set",
    price: "PKR 9,200",
  },
  {
    id: 3,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC5JANp6kFiwu4vcr7zrAP5uKWzkb7wLrZwUd2vtGDQHqQpigL-je4E8_vCTVsGDXyGZpNT8i2RdOssYvTIV75Dpoo7K9NjVlFgvCT09NgHDHvAjnQnKTooT4q0UVSMDM55JIL-6mfqNbrqtud8hQ4t5CRzSXscMJOeevnaWPJ80YMOj_XQ_TFA3-mbKiwc9yqpVk6FLgR3cy4ymrzFC5U5OXfwnGdOZ5ZTGOnuB5yL48LJNvsedaMp2IB-4Vc9sos9ADBOMGU90v4",
    alt: "Midnight Orbit 40mm",
    category: "Watches",
    name: "Midnight Orbit 40mm",
    price: "PKR 32,000",
  },
  {
    id: 4,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHJsLp3yeiF2ybm4gpYTUWw5MgWVbIhzz2BSsYZZczyjdhi3ZLk0zgiBdHQDaH0XLXOBMpyfF_mqBpQzKPzpbvYFVvaeQ84KlSYV9f_LosyzPTndUo1fJ2xwPGFbKPRwwGZK7iJreyzh9doSQWw52V8XRwpiJy-5EOqDByb98ryboi0tAKBwCeT59Kowx7Ih9TOdQ2R78KTwFHVoc8dYW4nLJbdwjJM6Lrk7TlDV93EV8CVkg8fHgMCorAOQRcQuuvBXjiMwwBTX0",
    alt: "E-Street Silk Scarf",
    category: "Apparel",
    name: "E-Street Silk Scarf",
    price: "PKR 12,000",
  },
];

const ProfileOverview = () => {
  return (
    <div className="w-full min-w-0">
      {/* Profile Header Start */}
      <header className="mb-5 w-full flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        <div className="space-y-4 flex flex-col justify-center items-center md:items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--primary)/10 text-(--theme-text) text-[12px] font-bold uppercase tracking-widest">
            <FaAward className="text-[16px]" />
            Premium Tier Member
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl text-center md:text-left font-bold tracking-tight text-on-surface leading-tight">Sarah Ahmed</h1>
            <p className="text-zinc-500 text-sm text-center md:text-left sm:text-base mt-2">Curating high-end lifestyle since January 2024</p>
          </div>
        </div>
        <Link to={"/profile/settings"} className="px-6 sm:px-8 py-3 bg-(--primary) text-white rounded-lg text-sm font-bold uppercase hover:scale-105 transition-all duration-500 inline-flex items-center gap-2 md:self-auto cursor-pointer">
          <FaPenToSquare className="text-[18px]" />
          Edit Profile
        </Link>
      </header>
      {/* Profile Header End */}

      {/* Info Cards Section Start */}
      <div className="flex flex-col lg:flex-row gap-6 mb-5">
        {/* Personal Info */}
        <div className="flex-1 min-w-0 bg-gray-100 border border-gray-300 rounded-xl p-6">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl font-bold text-on-surface">Account Information</h3>
            <button className="text-(--secondary-text) py-2 px-5 bg-(--primary) rounded-lg text-xs font-bold uppercase hover:scale-105 transition-all duration-500 cursor-pointer shrink-0">Update</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {shopNestAccountInfo.map((info) => {
              return (
                <div className="min-w-0 space-y-1" key={info.id}>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">{info.label}</span>
                  <p className="text-base font-medium text-on-surface wrap-break-words">{info.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shipping Summary */}
        <div className="w-full lg:w-80 shrink-0 bg-(--primary) text-white rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">Active Shipping</h3>
            <p className="text-sm leading-relaxed opacity-90">
              Villa 42, E-Street, Block 4,
              <br />
              Clifton, Karachi,
              <br />
              Pakistan, 75500
            </p>
          </div>
          <div className="mt-8 pt-4 border-t border-white/20 relative z-10 flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">Primary</span>
            <button className="hover:scale-110 transition-transform cursor-pointer">
              <FaChevronRight className="text-lg" />
            </button>
          </div>
          <FaTruck className="absolute -bottom-4 -right-4 text-[100px] opacity-10 rotate-12" />
        </div>
      </div>
      {/* Info Cards Section End */}

      {/* Recently Viewed Start */}
      <section className="mt-10 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-bold text-on-surface">Resumed for You</h2>
            <p className="text-zinc-500 text-sm">Pick up where you left off in the atelier</p>
          </div>
          <a className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1 group shrink-0" href="#">
            Browse All
            <FaArrowRight className="text-[16px] group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="flex flex-wrap gap-4">
          {shopNestRecentlyViewed.map((product) => {
            return (
              <div
                className="group cursor-pointer flex items-center gap-3 w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] bg-surface-container-lowest border border-gray-300 rounded-xl p-3 hover:border-primary/40 hover:shadow-sm transition-all"
                key={product.id}
              >
                <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                  <img
                    alt={product.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={product.image}
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">{product.category}</span>
                  <h4 className="text-sm font-medium text-on-surface line-clamp-1 mt-0.5">{product.name}</h4>
                  <p className="text-primary font-bold text-sm mt-0.5">{product.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Recently Viewed End */}
    </div>
  );
};

export default ProfileOverview;