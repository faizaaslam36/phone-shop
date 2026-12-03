const ContactBanner = () => {
  return (
    <section className="bg-white py-20 text-center">
      <div className="mx-auto w-[calc(100%-40px)] max-w-2xl">
        {/* Top Small Label */}
        <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#8b7a9e]">
          REAL PEOPLE, READY TO HELP
        </p>

        {/* Main Heading */}
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#25252c] sm:text-3xl md:text-4xl">
          Let’s get you connected.
        </h2>

        {/* Description Paragraph */}
        <p className="mt-4 text-xs leading-relaxed text-[#77717e] sm:text-sm">
          A product question, a repair, or just a little advice? <br /> Start a
          conversation. We’d love to help.
        </p>
      </div>
    </section>
  );
};

export default ContactBanner;
