import { ArrowRight } from "lucide-react";

const RepairHero = ({ onOpenForm }) => {
  return (
    <>
      <section className="bg-white py-20 text-center">
        <div className="mx-auto w-[calc(100%-40px)] max-w-2xl">
          {/* Top Small Label */}
          <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#8b7a9e]">
            REPAIR. RESTORE. RECONNECT.
          </p>

          {/* Main Heading */}
          <h2 className="mt-[15px] text-2xl font-bold tracking-tight text-[#25252c] sm:text-3xl md:text-4xl">
            Good tech deserves <br /> a second chance.
          </h2>

          {/* Description Paragraph */}
          <p className="mt-4 text-xs leading-relaxed text-[#77717e] sm:text-sm">
            Expert repairs, clear pricing, and no unnecessary surprises.
            <br /> Let’s get your favorite device back to its best.
          </p>

          {/* Bottom Link */}
          <button
            href="/aboutus"
            onClick={onOpenForm}
            className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#6d4c9f] transition hover:text-[#533580]"
          >
            Start a repair inquiry
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </section>
    </>
  );
};

export default RepairHero;
