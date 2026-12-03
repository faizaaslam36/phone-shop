import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import PRODUCTS from "../data/Products";

const featuredProducts = PRODUCTS.filter((item) => item.featured);

// Tabs data se bante hain, is liye category ka naam kabhi mismatch nahi hoga
const TABS = [
  "All products",
  ...new Set(featuredProducts.map((item) => item.category)),
];

const FeaturedProducts = () => {
  const [activeTab, setActiveTab] = useState("All products");

  const filteredProducts =
    activeTab === "All products"
      ? featuredProducts
      : featuredProducts.filter((item) => item.category === activeTab);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1240px] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        {/* Top Title */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[#25252c] md:text-3xl">
            Meet your next upgrade.
          </h2>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#25252c] hover:text-[#7349b5]"
          >
            View all products
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#f2eff8] text-[#7349b5]"
                    : "text-[#77717e] hover:bg-[#f5f3f8]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-[#77717e]">
            A few of our current favorites
          </p>
        </div>

        {/* Product Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="mt-10 text-center text-gray-500">
            No featured products found in this category.
          </p>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;