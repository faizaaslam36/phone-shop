import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const AboutIntro = () => {
  return (
    <section className="bg-white py-20 text-center">
      <div className="mx-auto w-[calc(100%-40px)] max-w-2xl">
        {/* Top Small Label */}
        <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#8b7a9e]">
          More than a tech shop
        </p>

        {/* Main Heading */}
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#25252c] sm:text-3xl md:text-4xl">
          Your tech. Our people. A better connection.
        </h2>

        {/* Description Paragraph */}
        <p className="mt-4 text-xs leading-relaxed text-[#77717e] sm:text-sm">
          We believe the best tech comes with a human touch. Honest advice,
          thoughtful service, and people who care about finding what’s right for
          you.
        </p>

        {/* Bottom Link */}
        <Link
          href="/aboutus"
          className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#6d4c9f] transition hover:text-[#533580]"
        >
          Get to know Phone Shop
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default AboutIntro;
