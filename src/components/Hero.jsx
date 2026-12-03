import { Link } from "react-router-dom";
import { ArrowRight, Wrench, ShieldCheck, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f3f8]">
      {/* Main Grid Container */}
      <div className="mx-auto min-h-[520px] w-[calc(100%-40px)] max-w-[1240px] items-center md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)] lg:grid lg:grid-cols-[1.02fr_1fr]">
        {/* LEFT SIDE CONTENT */}
        <div className="relative z-10 py-[35px] xl:pb-[45px] xl:pt-10">
          <span className="mb-6 flex items-center gap-2 text-[7px] font-semibold uppercase tracking-[1px] text-[#6d5d7b] md:text-[9px] md:tracking-[1.65px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7349b5] shadow-[0_0_0_4px_#e7e0ef]"></span>
            Your local tech destination
          </span>

          <h1 className="text-[44px] font-extrabold leading-[1.12] tracking-[-2px] text-[#25252c] md:text-[56px] md:tracking-[-3.5px] xl:text-[clamp(48px,4.9vw,70px)]">
            Big on tech.
            <br />
            Bigger on <span className="text-[#7349b5]">you.</span>
          </h1>

          <p className="mb-[26px] mt-[22px] text-[10px] leading-[1.95] text-[#77717e] md:text-xs">
            The latest phones. The right accessories. Repairs you can trust.
            <br className="hidden md:block" />
            Everything you need to stay connected, all in one place.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            <Link
              href="/shop"
              className={
                "base-button bg-[#7349b5] text-white hover:bg-[#603b9c]"
              }
            >
              Find your next upgrade
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/repairs"
              className={
                " base-button border-[#d8d3de] bg-transparent text-[#45404e] hover:bg-[#ede7f5]"
              }
            >
              <Wrench size={16} />
              Book a repair
            </Link>
          </div>

          {/* Community Avatars & 4.9/5 Rating */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              <img
                className="h-8 w-8 rounded-full border-2 border-[#f5f3f8] object-cover"
                src="/review.jpg"
                alt="user"
              />
              <img
                className="h-8 w-8 rounded-full border-2 border-[#f5f3f8] object-cover"
                src="/review1.jpg"
                alt="user"
              />
              <img
                className="h-8 w-8 rounded-full border-2 border-[#f5f3f8] object-cover"
                src="/review2.jpg"
                alt="user"
              />
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f5f3f8] bg-[#e7e0ef] text-[9px] font-bold text-[#7349b5]">
                2k+
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#25252c]">
                <div className="flex text-[#7349b5]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="currentColor" />
                  ))}
                </div>
                <span className="ml-1">4.9/5</span>
              </div>
              <p className="text-[10px] text-[#77717e]">
                Loved by our local community
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE SHOWCASE */}
        <div className="relative flex items-center justify-center py-12 lg:py-0">
          <div className="h-[290px] w-[290px] rounded-full bg-[#e7e0ef] sm:h-[360px] sm:w-[360px] xl:h-[410px] xl:w-[410px]"></div>

          {/* 2. Mobile Image  */}
          <img
            src="/iphone-pro.png"
            alt="Hero Image"
            className="absolute h-[430px] w-[600px] -rotate-12 drop-shadow-2xl transition-transform duration-500 hover:-rotate-6 sm:w-[310px] xl:w-[350px]"
          />

          {/* 3. Top-Left Message Card ("Great tech. Guaranteed.") */}
          <div className="absolute left-2 top-12 z-10 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg -rotate-3 sm:left-6 sm:top-16">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f2ecfa] text-[#7349b5]">
              <ShieldCheck size={17} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#25252c]">
                Great tech. Guaranteed.
              </p>
              <p className="text-[10px] text-[#77717e]">
                Quality you can count on.
              </p>
            </div>
          </div>

          {/* 4. Bottom-Right Product Card ("iPhone 16 Pro") */}
          <Link
            href="/shop"
            className="group absolute bottom-6 right-2 z-10 flex w-[235px] items-center justify-between rounded-xl bg-white p-4 shadow-xl transition hover:-translate-y-1 sm:bottom-8 sm:right-4 sm:w-[265px] sm:p-5"
          >
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#77717e]">
                The upgrade you deserve
              </p>
              <h2 className="mt-1 text-base font-bold text-[#25252c] sm:text-lg">
                iPhone 16 Pro
              </h2>
              <p className="mt-0.5 text-[11px] text-[#77717e]">
                Pro in every way.{" "}
                <span className="font-semibold text-[#25252c]">From $999</span>
              </p>
            </div>
            <ArrowRight
              size={16}
              className="text-[#25252c] transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* BOTTOM FOOTER STRIP */}
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-[1240px] items-center justify-between border-t border-[#e7e0ef]/60 py-4 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#77717e] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        <div>
          <span>New & Certified Devices</span>
          <span className="h-[1px] w-6 bg-[#d8d3de]"></span>
          <span className="hidden sm:inline">Made for your everyday.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
