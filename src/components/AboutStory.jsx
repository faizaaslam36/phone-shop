import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const AboutStory = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans antialiased bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Image Column */}
        <div className="w-full overflow-hidden rounded-2xl bg-[#F4F1F8] shadow-sm">
          <img
            alt="A close-up of an iPhone, thoughtfully designed for everyday life"
            src="/about-img.jpg"
            className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        {/* Content Column */}
        <div className="flex flex-col items-start max-w-xl">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7C718D] mb-3.5">
            A HUMAN TOUCH IN A DIGITAL WORLD
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-[1.15] mb-6">
            Less jargon.
            <br />
            More genuine help.
          </h2>

          <p className="text-[15px] sm:text-[16px] text-[#6B6675] leading-relaxed mb-4">
            From your first laptop to a phone that keeps up with your day,
            choosing tech is personal. We take the time to understand what you
            need, explain your options, and help you make a confident choice.
          </p>

          <p className="text-[15px] sm:text-[16px] text-[#6B6675] leading-relaxed mb-8">
            And when something goes wrong? We’re here for that too. Our approach
            is simple: honest advice, thoughtful care, and no pressure.
          </p>

          <Link
            href="/shop"
            type="button"
            className=" base-button inline-flex items-center gap-2 text-[15px] font-medium text-gray-900 hover:text-[#6B46C1] transition-colors group cursor-pointer"
          >
            <span>Find your everyday tech</span>
            <ArrowRight
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
export default AboutStory;
