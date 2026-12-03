import { Link } from "react-router-dom";
import { ArrowRight, Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import ShopFilter from "./ShopFilter";
import ProductCard from "./ProductCard";
import PRODUCTS from "../data/Products";

const categories = [
  "All products",
  "iPhones",
  "MacBook",
  "iPads",
  "AirPods",
  "Apple Watch",
  "Cases & Accessories",
  "Phones",
  "Earbuds",
  "Laptops",
  "Accessories",
];
const brandNames = [
  "All Brands",
  "Apple",
  "Samsung",
  "Google Pixel",
  "OnePlus",
  "Nothing Phone",
  "Dell",
  "HP",
  "Lenovo",
  "Other",
];

// ---- Ye cheezein sirf PRODUCTS par depend karti hain aur PRODUCTS kabhi
// ---- change nahi hota, is liye component ke BAHAR (ek hi baar calculate hoti hain)
const uniqueBrands = [...new Set(PRODUCTS.map((item) => item.brand))];

// Har brand ki categories: { Apple: ["iPhones", "MacBook", ...], Samsung: [...] }
const brandCategories = {};
// Har brand ke kitne products: { Apple: 18, Samsung: 4, ... }
const brandCounts = {};

uniqueBrands.forEach((brand) => {
  const brandProducts = PRODUCTS.filter((item) => item.brand === brand);
  brandCategories[brand] = [...new Set(brandProducts.map((item) => item.category))];
  brandCounts[brand] = brandProducts.length;
});

const getCount = (brand, category) =>
  PRODUCTS.filter((item) => item.brand === brand && item.category === category)
    .length;

const ShopProducts = () => {
  // Saare useState component ke bilkul upar
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedBrand, setSelectedBrand] = useState(brandNames[0]);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("Featured");
  const [openBrand, setOpenBrand] = useState("");

  // 1) Filter: category AND brand AND search teeno match hon
  const filteredProducts = PRODUCTS.filter((item) => {
    const categoryMatch =
      selectedCategory === categories[0] || item.category === selectedCategory;
    const brandMatch =
      selectedBrand === brandNames[0] || item.brand === selectedBrand;
    const searchMatch = item.title
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());

    return categoryMatch && brandMatch && searchMatch;
  });

  // 2) Sort: [...] se COPY banate hain, kyun ke sort() asli array badal deta hai
  const sortedProducts = [...filteredProducts];

  if (sortBy === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "a-z") {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  const handleReset = () => {
    setSelectedCategory(categories[0]);
    setSearchText("");
    setSortBy("Featured");
    setSelectedBrand(brandNames[0]);
    setOpenBrand("");
  };

  const handleBrandClick = (brand) => {
    setOpenBrand(openBrand === brand ? "" : brand);
  };

  const handleCategoryClick = (brand, category) => {
    setSelectedBrand(brand);
    setSelectedCategory(category);
  };

  const handleAllClick = () => {
    setSelectedBrand(brandNames[0]);
    setSelectedCategory(categories[0]);
    setOpenBrand("");
  };

  const isAllSelected =
    selectedBrand === brandNames[0] && selectedCategory === categories[0];

  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1240px] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        {/* Top Title */}
        <div>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-3 text-sm text-[#77717e]">
            <Link to="/" className="hover:text-[#7349b5]">
              Home
            </Link>
            <ArrowRight size={14} />
            <span className="font-medium text-[#25252c]">Shop</span>
          </nav>
          {/* Heading block */}
          <div className="mt-8 md:mt-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8c8994] md:text-[11px]">
              Find your next favorite
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#222126] sm:text-4xl lg:text-[42px]">
              The good stuff, all in one place.
            </h1>

            <p className="mt-3 text-sm font-normal text-[#7e7b87] md:text-[15px]">
              Discover the tech that fits your everyday. Find it. Love it. Make
              it yours.
            </p>
          </div>
        </div>

        {/* Sidebar + Products */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr]">
          {/* Left: sidebar */}
          <ShopFilter
            brands={uniqueBrands}
            brandCategories={brandCategories}
            brandCounts={brandCounts}
            getCount={getCount}
            openBrand={openBrand}
            selectedBrand={selectedBrand}
            selectedCategory={selectedCategory}
            isAllSelected={isAllSelected}
            totalCount={PRODUCTS.length}
            onAllClick={handleAllClick}
            onBrandClick={handleBrandClick}
            onCategoryClick={handleCategoryClick}
            onReset={handleReset}
          />

          {/* Right: products */}
          <div>
            <div className="mb-8 flex items-center gap-4">
              <div className="relative flex-1">
                <Search
                  size={22}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8a8394]"
                />
                <input
                  type="text"
                  placeholder="Find your phone, laptop, or accessory..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-10 w-100 rounded-xl border border-[#ece8f2] bg-[#fdfcff] pl-14 pr-5 text-base text-[#25252c] outline-none transition placeholder:text-[#8a8394] focus:border-[#7349b5] focus:ring-2 focus:ring-[#7349b5]/20"
                />
              </div>

              {
                <div className="flex items-center gap-3">
                  <span className="hidden text-sm text-[#8a8394] sm:block">
                    Sort by
                  </span>

                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="h-10 cursor-pointer appearance-none rounded-xl border border-[#ece8f2] bg-[#fdfcff] pl-4 pr-10 text-sm text-[#25252c] outline-none transition focus:border-[#7349b5] focus:ring-2 focus:ring-[#7349b5]/20"
                    >
                      <option value="Featured">Featured</option>
                      <option value="low-high">Price: Low to High</option>
                      <option value="high-low">Price: High to Low</option>
                      <option value="a-z">Name: A to Z</option>
                    </select>

                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#25252c]"
                    />
                  </div>
                </div>
              }
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="mt-10 text-center text-gray-500">
                No products found in this category.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopProducts;