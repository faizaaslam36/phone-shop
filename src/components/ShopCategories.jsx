import { Smartphone, Laptop, Headphones, Wrench, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const CATEGORIES = [
  {
    icon: Smartphone,
    title: "Phones",
    subtitle: "Your world, in your pocket.",
    bg: "bg-[#f2eff8]",
    href: "/shop",
  },
  {
    icon: Laptop,
    title: "Laptops",
    subtitle: "Big ideas start here.",
    bg: "bg-[#f3f4f6]",
    href: "/shop",
  },
  {
    icon: Headphones,
    title: "Accessories",
    subtitle: "The little things that level up.",
    bg: "bg-[#f9f1e8]",
    href: "/shop",
  },
  {
    icon: Wrench,
    title: "Repairs",
    subtitle: "More life for your tech.",
    bg: "bg-[#eef4ee]",
    href: "/repairs",
  },
];

const ShopCategories = () => {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1240px] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        
        {/* Top Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[1.6px] text-[#77717e]">
              Find your kind of tech
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#25252c] md:text-3xl">
              A little something for every day.
            </h2>
          </div>

          <p className="text-xs text-[#77717e]">
            Work, play, and everything in between.
          </p>
        </div>

        {/* 4 Category Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={index}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl ${item.bg} px-5 py-6 transition duration-300 hover:-translate-y-1 hover:shadow-md`}
              >
                <div className="flex items-center gap-4">
                  {/* Left Icon */}
                  <Icon size={24} strokeWidth={1.5} className="text-[#5e586b]" />

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-sm font-bold text-[#25252c]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#77717e]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Arrow */}
                <ArrowRight
                  size={16}
                  className="text-[#5e586b] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ShopCategories;
