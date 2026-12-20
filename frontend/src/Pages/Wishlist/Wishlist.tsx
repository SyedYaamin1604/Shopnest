import { Link } from "react-router-dom";
import {
  FaHeart,
  FaCartShopping,
  FaTrash,
  FaBagShopping,
  FaBell,
} from "react-icons/fa6";
import LoginModal from "../../Component/LoginModal";
import { useState } from "react";

const shopNestWishlistItems = [
  {
    id: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGxvAvHBcBt8dw2cH6vJbszAf-DwvL4JpkB3ijQ8E6StxzGtAd5TbzEa7t83Mtf70W3wr3MliSbgwymZOvdR94tOFHzP5Xup55QNqm7F0d5gultm78yBObg_LQHiF13mKWEfkPXI-qot2THCRHpOhImHJHx11wfzcS96D8C3V0QupMnH75qcMnlchbFEr7LaZhq9F-GRr-qd1qAgdS9CAKC8W_f7LupjinEjh4iL086zzcldwpOD323jzvyWBaXzkKdIsdceQ6qOs",
    alt: "Luxury Silk Blouse",
    collection: "Atelier Collection",
    name: "Luxury Silk Blouse",
    price: "PKR 14,500",
    outOfStock: false,
  },
  {
    id: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPQn8IiWTyIAd8NG0sAVeUyA8Q2FIUwEv5B0XM6jyhvF_yLKHDDjGJQTipLR43v09c77OOGjBZ-ohg8sJJdZ_fPsmxq2wWlKZ30bemqKAKPf4vBCXtUh9VkuYrjHzqStUOp7wNe3A3xJOfZTcfhXrXs_zgr-2MhA-QiIsRUCF6nzXmT50CxL_TbQgbH9jvTtfGdgLNFroOlR2vozkcF-VsIESb-GdOAJxUKMlgajdYaaGPM3jynvxK_8OF-62DEK5pCnH8CuNnQBM",
    alt: "Leather Slingback Heels",
    collection: "Heritage Footwear",
    name: "Leather Slingback Heels",
    price: "PKR 22,000",
    outOfStock: true,
  },
  {
    id: 3,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvBhC9IkZ1mOLC2ix9oXOnxVu1WLEDD1LcjYqqn8hNcyMCzAykvyyAvvhyXW0AfTm2zWGWEjx844tMI50blXImmO7tSjc9av__UGz3uI3RaWPdps57LklIJ6pLcsEb6vtgfT2GFlDDEIGq1biJASv0rCy3JNHB6_xCpuiN-NhfbcoWmsBprjKxQjOBO-_GS_246OttZxbIwYBpg1YttARs90gqZf0EIKq79NIxx2bVw6Q5YEdBC97IOblxQ_CtqhJ262A5nSrrT_8",
    alt: "Structured Leather Tote",
    collection: "Everyday Luxe",
    name: "Structured Leather Tote",
    price: "PKR 18,900",
    outOfStock: false,
  },
  {
    id: 4,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzxtuAWw8h4Im0cExtz8Rf2gFGEIUlLjw0Z_2bffUT3CF2pbqbBBVslODGYmLrRZM7nwkV3KTSdY33x0d9_613J3eU7aEyHp-ODrAkuEruMzLriEWdW3RBgWFksYcfoggwXXzGsoWAkM-A1S4B6ejtkO8LAeA8UPVdgq4LYHumXL6dsb7updYO_TlzQNbtHLOZcb1B2-oUB6kGH6eY26tknrzpxQSedt-vTj-VsVrqRvZiuN-IatWvVgtuWE8x4huWBdJVz_7lmaU",
    alt: "Gold Plated Hoop Earrings",
    collection: "Fine Accents",
    name: "Gold Plated Hoop Earrings",
    price: "PKR 6,500",
    outOfStock: false,
  },
  {
    id: 5,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzxtuAWw8h4Im0cExtz8Rf2gFGEIUlLjw0Z_2bffUT3CF2pbqbBBVslODGYmLrRZM7nwkV3KTSdY33x0d9_613J3eU7aEyHp-ODrAkuEruMzLriEWdW3RBgWFksYcfoggwXXzGsoWAkM-A1S4B6ejtkO8LAeA8UPVdgq4LYHumXL6dsb7updYO_TlzQNbtHLOZcb1B2-oUB6kGH6eY26tknrzpxQSedt-vTj-VsVrqRvZiuN-IatWvVgtuWE8x4huWBdJVz_7lmaU",
    alt: "Gold Plated Hoop Earrings",
    collection: "Fine Accents",
    name: "Gold Plated Hoop Earrings",
    price: "PKR 6,500",
    outOfStock: false,
  },
  {
    id: 6,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzxtuAWw8h4Im0cExtz8Rf2gFGEIUlLjw0Z_2bffUT3CF2pbqbBBVslODGYmLrRZM7nwkV3KTSdY33x0d9_613J3eU7aEyHp-ODrAkuEruMzLriEWdW3RBgWFksYcfoggwXXzGsoWAkM-A1S4B6ejtkO8LAeA8UPVdgq4LYHumXL6dsb7updYO_TlzQNbtHLOZcb1B2-oUB6kGH6eY26tknrzpxQSedt-vTj-VsVrqRvZiuN-IatWvVgtuWE8x4huWBdJVz_7lmaU",
    alt: "Gold Plated Hoop Earrings",
    collection: "Fine Accents",
    name: "Gold Plated Hoop Earrings",
    price: "PKR 6,500",
    outOfStock: false,
  },
];

const Wishlist = () => {
  const [isLoggedIn, _setIsLoggedIn] = useState(true);
  return (
    <>
      {isLoggedIn ? (
        <div className="bg-background min-h-screen font-body text-on-surface">
          {/* Main Content Container Start */}
          <main className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
            {/* Wishlist Content Start */}
            <section className="grow min-w-0">
              {/* Header Start */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2 mb-5">
                <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-on-surface">
                  My Wishlist (5 items)
                </h1>
              </div>
              {/* Header End */}

              {/* Actions Bar Start */}
              <div className="flex flex-col gap-6 mb-5 bg-surface-container-low p-4 sm:p-6 rounded-xl">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <label className="flex items-center gap-3 cursor-pointer group shrink-0">
                      <input
                        className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20"
                        type="checkbox"
                      />
                      <span className="text-sm font-medium uppercase tracking-tighter text-on-surface-variant group-hover:text-primary transition-colors whitespace-nowrap">
                        Select All
                      </span>
                    </label>
                    <div className="hidden lg:block h-4 w-px bg-outline-variant/30"></div>
                    <button className="flex items-center gap-2 text-sm font-semibold text-primary-container hover:text-primary transition-colors cursor-pointer shrink-0 whitespace-nowrap">
                      <FaCartShopping className="text-lg" />
                      Move All to Cart
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-error transition-colors cursor-pointer shrink-0 whitespace-nowrap">
                      <FaTrash className="text-lg" />
                      Remove All
                    </button>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 whitespace-nowrap">
                      Sort By
                    </span>
                    <select className="bg-transparent border-none text-sm font-semibold focus:ring-0 cursor-pointer pr-8 py-0">
                      <option>Date Added</option>
                      <option>Price Low-High</option>
                      <option>Price High-Low</option>
                    </select>
                  </div>
                </div>
              </div>
              {/* Actions Bar End */}

              {/* Product Grid Start */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                {shopNestWishlistItems.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="group relative bg-surface-container-lowest rounded-xl border border-gray-300 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
                    >
                      <div className="aspect-square bg-white relative overflow-hidden">
                        <img
                          alt={item.alt}
                          className={
                            item.outOfStock
                              ? "w-full h-full object-cover grayscale opacity-30"
                              : "w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          }
                          src={item.image}
                        />
                        {item.outOfStock ? (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="bg-surface/90 text-on-surface px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                              Out of Stock
                            </span>
                          </div>
                        ) : null}
                        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                          {/* Here condition will implement to manage this in wishlist after reload it will remove  */}
                          <FaHeart className="text-error text-xl" />
                        </button>
                      </div>
                      <div className="p-4 sm:p-5 flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                          {item.collection}
                        </span>
                        <h3
                          className={
                            item.outOfStock
                              ? "text-sm font-medium text-on-surface/50 line-clamp-1"
                              : "text-sm font-medium text-on-surface line-clamp-1"
                          }
                        >
                          {item.name}
                        </h3>
                        <p
                          className={
                            item.outOfStock
                              ? "text-lg font-bold text-zinc-400 mt-1 mb-3"
                              : "text-lg font-bold text-primary mt-1 mb-3"
                          }
                        >
                          {item.price}
                        </p>
                        {item.outOfStock ? (
                          <button className="w-full bg-white border border-primary-container text-primary-container py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-container/5 transition-colors cursor-pointer">
                            <FaBell className="text-lg" />
                            Notify Me
                          </button>
                        ) : (
                          <button className="w-full text-(--theme-text) border- border-(--theme-text) py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-(--primary) hover:text-(--secondary-text) transition-colors cursor-pointer">
                            <FaBagShopping className="text-lg" />
                            Move to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Product Grid End */}

              {/* Bottom Spacer Start */}
              <div className="mt-10 py-5 border-t border-outline-variant/10 flex flex-col items-center text-center px-4">
                <p className="text-zinc-400 text-sm max-w-xs">
                  Curate your perfect wardrobe. Items in your wishlist are saved
                  for 60 days.
                </p>
                <Link
                  to={"/shop"}
                  className="mt-6 text-[12px] font-black uppercase tracking-widest text-primary-container hover:text-primary underline"
                >
                  Continue Shopping
                </Link>
              </div>
              {/* Bottom Spacer End */}
            </section>
            {/* Wishlist Content End */}
          </main>
          {/* Main Content Container End */}
        </div>
      ) : (
        <LoginModal />
      )}
    </>
  );
};

export default Wishlist;