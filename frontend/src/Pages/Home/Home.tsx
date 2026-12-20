import { useState } from "react";
import HeroImg from "../../assets/Home.png";
import { Link } from "react-router-dom";
import { FaLongArrowAltRight, FaTruck } from "react-icons/fa";
import {
  MdOutlineAssignmentReturn,
  MdOutlineDevices,
  MdOutlineSupportAgent,
} from "react-icons/md";
import { RiSecurePaymentFill } from "react-icons/ri";

const Home = () => {
  const shopNestServices = [
    {
      icon: <FaTruck />,
      title: "Free Delivery",
      content: "On Orders over PKR 5,000",
    },
    {
      icon: <MdOutlineAssignmentReturn />,
      title: "Easy Returns",
      content: "30-day return policy",
    },
    {
      icon: <RiSecurePaymentFill />,
      title: "Secure Payments",
      content: "100% Secure checkouts",
    },
    {
      icon: <MdOutlineSupportAgent />,
      title: "24/7 Support",
      content: "Dedicated Support Team",
    },
  ];

  const shopNestCategories = [
    {
      icon: <MdOutlineDevices />,
      category: "Electronics",
      items: "1,243 Items",
    },
    {
      icon: <MdOutlineDevices />,
      category: "Electronics",
      items: "1,243 Items",
    },
    {
      icon: <MdOutlineDevices />,
      category: "Electronics",
      items: "1,243 Items",
    },
    {
      icon: <MdOutlineDevices />,
      category: "Electronics",
      items: "1,243 Items",
    },
    {
      icon: <MdOutlineDevices />,
      category: "Electronics",
      items: "1,243 Items",
    },
  ];

  const SaleCategories = [
    {
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      type: "Eyewear",
      title: "Aviator Platinum Series",
      oldPrice: "25,000",
      newPrice: "18,000",
    },
    {
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      type: "Eyewear",
      title: "Aviator Platinum Series",
      oldPrice: "25,000",
      newPrice: "18,000",
    },
    {
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      type: "Eyewear",
      title: "Aviator Platinum Series",
      oldPrice: "25,000",
      newPrice: "18,000",
    },
    {
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      type: "Eyewear",
      title: "Aviator Platinum Series",
      oldPrice: "25,000",
      newPrice: "18,000",
    },
    {
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      type: "Eyewear",
      title: "Aviator Platinum Series",
      oldPrice: "25,000",
      newPrice: "18,000",
    },
  ];

  const CategoryTab = [
    "All Products",
    "Electronics",
    "Fashion",
    "Beauty",
    "Home",
  ];

  const newArrival = [
    {
      id: 1,
      name: "Instax Mini Collection",
      price: "PKR 14,500",
      image:
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
      alt: "Camera",
      category: "Electronics",
    },
    {
      id: 2,
      name: "Studio Pro Mic",
      price: "PKR 28,000",
      image:
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=300&fit=crop",
      alt: "Microphone",
      category: "Electronics",
    },
    {
      id: 3,
      name: "Alpine Rugged Boots",
      price: "PKR 11,200",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
      alt: "Boots",
      category: "Fashion",
    },
    {
      id: 4,
      name: "Radiance Glow Serum",
      price: "PKR 6,400",
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=300&fit=crop",
      alt: "Serum",
      category: "Beauty",
    },
    {
      id: 5,
      name: "Cloud Runner X10",
      price: "PKR 18,900",
      image:
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop",
      alt: "Sneakers",
      category: "Fashion",
    },
    {
      id: 6,
      name: "Creator Pro Tablet",
      price: "PKR 85,000",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
      alt: "Tablet",
      category: "Electronics",
    },
    {
      id: 7,
      name: "Gold-Rim Ceramic Set",
      price: "PKR 12,000",
      image:
        "https://images.unsplash.com/photo-1603190287605-e6ade32fa852?w=400&h=300&fit=crop",
      alt: "Plates",
      category: "Home",
    },
    {
      id: 8,
      name: "Tortoise Shell Shades",
      price: "PKR 6,500",
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      alt: "Sunglasses",
      category: "Fashion",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("All Products");

  const filtered =
    activeCategory === "All Products"
      ? newArrival.slice(0, 10)
      : newArrival
          .filter(
            (filterCategory) => filterCategory.category === activeCategory,
          )
          .slice(0, 10);

  return (
    <>
      {/* Hero Section Start */}
      <section className="min-h-[70vh] w-full mt-6">
        <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-5 bg-(--secondary) lg:mx-16 md:mx-6 mx-2 rounded-xl">
          <div className="w-full md:w-[50%] flex flex-col justify-center items-start gap-5 px-6 sm:px-10 md:p-20 pb-8 md:pb-20">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl text-center md:text-left font-extrabold leading-tight">
              Discover Products You'll Love
            </h1>
            <p className="text-base sm:text-lg text-center md:text-left md:text-[20px]">
              Experience curated collections tailored for your lifestyle.
              High-quality essentials delivered to your doorstep.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-5 w-full">
              <Link
                className="text-(--secondary-text) bg-(--primary) border-2 border-(--primary) hover:bg-(--secondary) hover:text-(--theme-text) hover:scale-105 p-2 w-44 sm:w-50 text-center rounded-md text-base sm:text-lg transition-all duration-500"
                to={"/shop"}
              >
                Shop Now
              </Link>
              <Link
                className="text-(--theme-text) bg-(--secondary) border-2 border-(--primary) hover:bg-(--primary) hover:text-(--secondary-text) hover:scale-105 p-2 w-44 sm:w-50 text-center rounded-md text-base sm:text-lg transition-all duration-500"
                to={"/categories"}
              >
                Browse Categories
              </Link>
            </div>
          </div>
          <div className="w-full md:w-[50%] h-[45vh] md:h-[90vh]">
            <img
              src={HeroImg}
              alt="ShopNest"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>
      {/* Hero Section End */}

      {/* Services Section Start */}
      <section className="w-full min-h-[30vh] mt-10">
        <div className="bg-(--secondary) grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-6 mx-2 md:mx-6 lg:mx-16 rounded-xl p-4">
          {shopNestServices.map((s) => {
            return (
              <div className="flex justify-center items-center gap-3 md:gap-5 py-6 px-3 md:px-5">
                <span className="text-3xl md:text-4xl lg:text-5xl text-(--theme-text) shrink-0">
                  {s.icon}
                </span>
                <div className="flex flex-col justify-center items-start">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    {s.title}
                  </h3>
                  <p className="text-xs md:text-sm">{s.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Services Section End */}

      {/* Category Section Start */}
      <section className="min-h-[50vh] w-full mt-10 px-4 md:px-8 lg:px-16">
        <div className="flex justify-between items-center">
          <div className="relative">
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold">
              Shop by Category
            </h1>
            <span className="absolute -bottom-2.5 left-0 h-1 bg-(--primary) transition-all duration-500 w-23" />
          </div>
          <Link
            className="flex justify-center items-center gap-2 text-(--theme-text) text-sm sm:text-base font-semibold hover:opacity-90 cursor-pointer"
            to={"/categories"}
          >
            View all
            <span>
              <FaLongArrowAltRight />
            </span>
          </Link>
        </div>
        {/* Categories map */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-10">
          {shopNestCategories.slice(0, 5).map((cat) => {
            return (
              <div
                key={cat.category}
                className="flex flex-col justify-center items-center gap-1 bg-(--secondary) p-6 md:p-8 rounded-lg w-[calc(50%-8px)] sm:w-40 md:w-48 lg:w-56 hover:scale-105 cursor-pointer transition-all duration-500"
                onClick={() => {
                  console.log(cat.category);
                }}
              >
                <span className="text-(--theme-text) text-3xl md:text-4xl">
                  {cat.icon}
                </span>
                <h2 className="text-base md:text-lg lg:text-xl font-bold">
                  {cat.category}
                </h2>
                <p className="text-xs md:text-sm">{cat.items}</p>
              </div>
            );
          })}
        </div>
      </section>
      {/* Category Section End */}

      {/* Sale Section Start */}
      <section className="min-h-[60vh] w-full mt-10 px-4 md:px-8 lg:px-16 py-10 bg-(--secondary)">
        <div className="flex justify-between items-center gap-2 pb-4">
          <div className="flex flex-wrap justify-start items-center gap-3 md:gap-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight">
              Flash Sale
            </h1>
            <div className="flex justify-center items-center gap-2 md:gap-3">
              <h2 className="py-1.5 px-2.5 md:py-2 md:px-3 bg-(--error) text-(--secondary-text) rounded-md text-sm md:text-base font-bold tabular-nums">
                04
              </h2>
              <span className="text-(--error) text-lg md:text-xl font-bold">
                :
              </span>
              <h2 className="py-1.5 px-2.5 md:py-2 md:px-3 bg-(--error) text-(--secondary-text) rounded-md text-sm md:text-base font-bold tabular-nums">
                22
              </h2>
              <span className="text-(--error) text-lg md:text-xl font-bold">
                :
              </span>
              <h2 className="py-1.5 px-2.5 md:py-2 md:px-3 bg-(--error) text-(--secondary-text) rounded-md text-sm md:text-base font-bold tabular-nums">
                50
              </h2>
            </div>
          </div>
          <div className="relative cursor-pointer shrink-0">
            <Link to={"/offers"}>
              <h1 className="text-sm md:text-base lg:text-lg font-bold whitespace-nowrap">
                See All Offers
              </h1>
              <span className="absolute -bottom-1 left-0 h-0.5 bg-black w-full" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-start items-stretch gap-4 mt-6">
          {/* Card */}
          {SaleCategories.slice(0, 5).map((sale) => {
            return (
              <div
                key={sale.title}
                className="flex flex-col w-[calc(100%-8px)] sm:w-[calc(50%-8px)] md:w-[calc(33%-10px)] xl:w-[calc(20%-20px)] bg-(--secondary) rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-500 cursor-pointer hover:scale-105"
              >
                <div className="relative w-full h-40 sm:h-44 md:h-48 bg-gray-50">
                  <span className="absolute top-2 left-2 bg-(--error) text-(--secondary-text) text-xs font-bold px-2 py-0.5 rounded z-10 uppercase">
                    Sale
                  </span>
                  <img
                    src={sale.src}
                    alt={sale.title}
                    className="w-full h-full object-cover "
                  />
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <p className="text-[10px] md:text-xs text-(--primary-text)/60 uppercase tracking-widest font-medium">
                    {sale.type}
                  </p>
                  <h3 className="text-sm md:text-base font-bold text-(--primary-text) leading-tight">
                    {sale.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-sm md:text-base font-extrabold text-(--primary-text)">
                      PKR {sale.newPrice}
                    </span>
                    <span className="text-xs md:text-sm text-(--primary-text)/60 line-through">
                      PKR {sale.oldPrice}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Sale Section End */}

      {/* New Arrival Section Start */}
      <section className="w-full my-10 px-4 md:px-8 lg:px-16">
        {/* Header */}
        <div className="flex flex-col justify-center items-center gap-4 mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            New Arrivals
          </h1>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4">
            {CategoryTab.map((tab, index) => {
              return (
                <button
                  key={index}
                  onClick={() => {
                    setActiveCategory(tab);
                  }}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all duration-500 hover:bg-(--primary) hover:text-(--secondary-text)  ${activeCategory === tab ? "bg-(--primary) text-(--secondary-text)" : "bg-(--secondary) text-(--theme-text)"}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex flex-wrap justify-center sm:justify-start items-stretch gap-4">
          {filtered.map((filter) => {
            return (
              <div
                key={filter.id}
                className="flex flex-col w-[calc(50%-8px)] sm:w-[calc(50%-8px)] md:w-[calc(25%-12px)] lg:w-56 bg-(--secondary)/40 rounded-xl overflow-hidden border border-gray-300 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              >
                <div className="w-full h-40 sm:h-44 md:h-48 bg-gray-100">
                  <img
                    src={filter.image}
                    alt={filter.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <h3 className="text-sm md:text-base font-semibold text-(--primary-text) leading-tight">
                    {filter.name}
                  </h3>
                  <span className="text-sm md:text-base font-bold text-(--theme-text)">
                    {filter.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* New Arrivals Section End */}

      {/* New Arrival Section End */}
    </>
  );
};

export default Home;
