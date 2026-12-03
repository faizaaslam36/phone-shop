import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutBanner = () => {
  return (
    <div>
      <section className="bg-white py-20 text-center">
        <div className="mx-auto w-[calc(100%-40px)] max-w-2xl">
          {/* Top Small Label */}
          <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#8b7a9e]">
            HELLO. WE’RE VOLT.
          </p>

          {/* Main Heading */}
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#25252c] sm:text-3xl md:text-4xl">
            Tech is what we do.
            <br /> People are why we do it.
          </h2>

          {/* Description Paragraph */}
          <p className="mt-4 text-xs leading-relaxed text-[#77717e] sm:text-sm">
            Your everyday tech should make life easier. So should your tech
            shop.
            <br /> We’re here for the right advice, the right device, and the
            little fixes that matter.
          </p>
          <br />

          {/* Bottom Link */}
          <Link
              href="/contact"
              className={"base-button bg-[#7349b5] text-white hover:bg-[#603b9c]"}
            >
              Meet Your Tech People
              <ArrowRight size={16} />
            </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutBanner;
