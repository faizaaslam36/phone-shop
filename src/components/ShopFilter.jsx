import { ChevronDown, ChevronRight } from "lucide-react";

const ShopFilter = ({
  brands,
  brandCategories,
  brandCounts,
  getCount,
  openBrand,
  selectedBrand,
  selectedCategory,
  isAllSelected,
  totalCount,
  onAllClick,
  onBrandClick,
  onCategoryClick,
  onReset,
}) => {
  return (
    <aside className="h-fit rounded-2xl border border-[#ece8f2] bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#25252c]">Filters</h2>
        <button
          onClick={onReset}
          className="text-sm text-[#7349b5] hover:underline"
        >
          Reset
        </button>
      </div>

      {/* All products */}
      <button
        onClick={onAllClick}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
          isAllSelected
            ? "bg-[#ede8f5] font-semibold text-[#7349b5]"
            : "text-[#25252c] hover:bg-[#f6f3fb]"
        }`}
      >
        <span>All products</span>
        <span className="text-xs text-[#8a8394]">{totalCount}</span>
      </button>

      {/* Brands */}
      <div className="mt-2 space-y-1">
        {brands.map((brand) => {
          const isOpen = openBrand === brand;

          return (
            <div key={brand}>
              {/* Brand heading */}
              <button
                onClick={() => onBrandClick(brand)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition hover:bg-[#f6f3fb] ${
                  isOpen ? "font-semibold text-[#25252c]" : "text-[#25252c]"
                }`}
              >
                <span className="flex items-center gap-2">
                  {isOpen ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                  {brand}
                </span>
                <span className="text-xs text-[#8a8394]">
                  {brandCounts[brand]}
                </span>
              </button>

              {/* Categories (sirf jab brand open ho) */}
              {isOpen && (
                <ul className="ml-5 mt-1 space-y-1 border-l border-[#ece8f2] pl-3">
                  {brandCategories[brand].map((category) => {
                    const isActive =
                      selectedBrand === brand && selectedCategory === category;

                    return (
                      <li key={category}>
                        <button
                          onClick={() => onCategoryClick(brand, category)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-sm transition ${
                            isActive
                              ? "bg-[#ede8f5] font-semibold text-[#7349b5]"
                              : "text-[#5d5966] hover:bg-[#f6f3fb]"
                          }`}
                        >
                          <span>{category}</span>
                          <span className="text-xs text-[#8a8394]">
                            {getCount(brand, category)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default ShopFilter;