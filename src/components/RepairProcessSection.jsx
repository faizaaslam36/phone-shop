const processSteps = [
  {
    number: "01",
    title: "Tell us what's wrong",
    description:
      "Share your device model and what’s happening using our inquiry form.",
  },
  {
    number: "02",
    title: "Get a clear, no-obligation quote",
    description:
      "We'll assess your device and confirm the price before any work begins.",
  },
  {
    number: "03",
    title: "Let our experts take care of it",
    description:
      "We'll keep you updated and let you know as soon as it's ready.",
  },
];

const RepairProcessSection = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 font-sans antialiased">
      {/* Soft Lavender Rounded Container */}
      <div className="max-w-7xl mx-auto bg-[#F4F1F8] rounded-2xl px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center">
        {/* Header */}
        <div className="max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7C718D] mb-3">
            SIMPLE FROM START TO FINISH
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 tracking-tight leading-tight">
            Less hassle. More peace of mind.
          </h2>
        </div>

        {/* 3-Column Responsive Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 max-w-5xl mx-auto mb-12 sm:mb-16">
          {processSteps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <span className="text-2xl sm:text-[26px] font-bold text-[#9E94AD] mb-3 tracking-tight">
                {step.number}
              </span>
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-gray-900 mb-2.5">
                {step.title}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#6B6675] leading-relaxed max-w-[270px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Disclaimer */}
        <p className="text-[12px] text-[#7D7787] max-w-3xl mx-auto leading-relaxed">
          Prices and turnaround times are estimates. A final quote follows
          assessment. No repair is booked until confirmed by the shop.
        </p>
      </div>
    </section>
  );
}
export default RepairProcessSection;
