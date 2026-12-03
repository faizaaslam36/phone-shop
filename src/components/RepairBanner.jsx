import { ArrowRight, Check, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
const RepairBanner = () => {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1240px] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        
        {/* Dark Purple Rounded Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-[#2a2135] px-8 py-12 text-white md:px-14 md:py-16 lg:grid lg:grid-cols-2 lg:items-center">
          
          {/* LEFT SIDE CONTENT */}
          <div className="relative z-10">
            <p className="text-[9px] font-semibold uppercase tracking-[1.8px] text-[#a79bb5]">
              A little fix. A lot more life.
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-[42px]">
              Cracked screen?
              <br />
              We’ve got you.
            </h2>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#b8afc4] md:text-sm">
              From screen replacements to battery boosts, our experts get your
              favorite devices back to their best.
            </p>

            {/* 3 Checkmarks Row */}
            <div className="mt-6 flex flex-wrap gap-5 text-[11px] text-[#d5cee0]">
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#9f7aea]" /> Expert technicians
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#9f7aea]" /> Quality parts
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#9f7aea]" /> Honest pricing
              </span>
            </div>

            {/* White Button */}
            <Link
              href="/repairs"
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3 text-xs font-semibold text-[#25252c] transition hover:-translate-y-0.5 hover:bg-[#f5f3f8]"
            >
              Explore repair services
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* RIGHT SIDE PHONE GRAPHIC */}
          <div className="relative mt-12 flex items-center justify-center lg:mt-0">
            
            {/* Faint Background Rings */}
            <div className="absolute h-72 w-72 rounded-full border border-white/5 bg-white/[0.02] md:h-96 md:w-96"></div>
            <div className="absolute h-52 w-52 rounded-full border border-white/5 bg-white/[0.02] md:h-72 md:w-72"></div>

            {/* Tilted Phone Outline (Pure Tailwind) */}
            <div className="relative flex h-64 w-36 rotate-12 flex-col items-center justify-center rounded-[28px] border-[3px] border-[#6b5e7a] bg-[#332940] p-4 shadow-2xl md:h-72 md:w-40">
              {/* Top Speaker Notch */}
              <div className="absolute top-3 h-1.5 w-10 rounded-full bg-[#6b5e7a]"></div>

              {/* Wrench Icon + Text Inside Phone */}
              <Wrench size={34} className="text-[#b8a5d6]" strokeWidth={1.6} />
              <p className="mt-3 text-xs font-semibold text-white">
                A fresh start.
              </p>
            </div>

            {/* Overlapping White Card ("Good as new.") */}
            <div className="absolute -bottom-3 -translate-x-12 -rotate-3 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-[#25252c] shadow-xl md:-translate-x-16">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef4ee] text-[#4a7c59]">
                <Check size={16} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-xs font-bold">Good as new.</p>
                <p className="text-[10px] text-[#77717e]">
                  Back to doing what you love.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default RepairBanner;
