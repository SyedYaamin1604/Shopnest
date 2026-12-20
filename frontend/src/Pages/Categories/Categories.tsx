import { Link } from "react-router-dom";
import { IoSearch } from "react-icons/io5";

const categoryCards = [
  {
    id: 1,
    title: "Electronics",
    count: "245 Products",
    image: "https://images.unsplash.com/photo-1607896426171-99097eb60cb6?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/electronics",
  },
  {
    id: 2,
    title: "Fashion",
    count: "2M+ Products",
    image: "https://images.unsplash.com/photo-1588632321641-60284c5b0c33?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/fashion",
  },
  {
    id: 3,
    title: "Home & Living",
    count: "127 Products",
    image: "https://images.unsplash.com/photo-1736580602800-0d455b2d4b49?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/home-living",
  },
  {
    id: 4,
    title: "Watches",
    count: "89 Products",
    image: "https://images.unsplash.com/photo-1749831754129-3a84b9fdeb87?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/watches",
  },
  {
    id: 5,
    title: "Footwear",
    count: "312 Products",
    image: "https://images.unsplash.com/photo-1731132198530-e4b2dc51d511?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/footwear",
  },
  {
    id: 6,
    title: "Jewelry",
    count: "156 Products",
    image: "https://images.unsplash.com/photo-1638617501607-5dfb8b079ebf?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/jewelry",
  },
  {
    id: 7,
    title: "Beauty",
    count: "203 Products",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/beauty",
  },
  {
    id: 8,
    title: "Sports",
    count: "98 Products",
    image: "https://images.unsplash.com/photo-1703114608920-682133cc2ea2?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/sports",
  },
  {
    id: 9,
    title: "Toys",
    count: "67 Products",
    image: "https://images.unsplash.com/photo-1575364289437-fb1479d52732?w=600&h=450&fit=crop&auto=format&q=80",
    link: "/categories/toys",
  },
];

const Categories = () => {
  return (
    <div className="w-full bg-white">

      {/* Page Title Start */}
      <div className="px-4 sm:px-8 lg:px-16 mt-2 lg:mt-10 mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-(--primary-text)">
          All Categories
        </h1>
      </div>
      {/* Page Title End */}

      {/* Shop By Category Hero Start */}
      <div className="mx-4 sm:mx-8 lg:mx-16 relative rounded-2xl overflow-hidden h-64 sm:h-90">
        <img
          src="https://images.unsplash.com/photo-1700893417465-fd14dbc27ffb?w=1400&h=600&fit=crop&auto=format&q=80"
          alt="Shop by category"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-red-950/90 via-red-900/80 to-orange-900/70"></div>

        <p className="absolute top-6 left-1/4 text-white/10 text-6xl sm:text-8xl font-bold rotate-[-8deg] select-none whitespace-nowrap">
          lifestyle
        </p>
        <p className="absolute bottom-2 right-6 text-white/10 text-4xl sm:text-6xl font-bold rotate-[-8deg] select-none whitespace-nowrap">
          work
        </p>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-white text-2xl sm:text-4xl font-bold mb-6">
            Shop by Category
          </h2>

          <div className="w-full max-w-md relative bg-gray-200 rounded-xl">
            <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-lg" />
            <input
              type="text"
              placeholder="Search 11+ categories or products..."
              className="w-full pl-11 pr-4 py-3 rounded-full outline-none text-sm sm:text-base"
            />
          </div>
        </div>
      </div>
      {/* Shop By Category Hero End */}

      {/* All Category Cards Start */}
      <div className="px-4 sm:px-8 lg:px-16 mt-10 mb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryCards.map((card) => {
          return (
            <div
              key={card.id}
              className="relative rounded-xl overflow-hidden h-56 sm:h-64 group cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40"></div>

              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-lg font-semibold">{card.title}</h3>
                <p className="text-gray-200 text-xs mb-3">{card.count}</p>

                <Link
                  to={card.link}
                  className="inline-block bg-white text-(--primary-text) text-xs font-medium px-4 py-2 rounded-md hover:bg-gray-100 transition-colors duration-300"
                >
                  Browse
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      {/* All Category Cards End */}
    </div>
  );
};

export default Categories;