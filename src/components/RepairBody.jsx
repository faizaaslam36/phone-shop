import {
  Smartphone,
  Plus,
  Wrench,
  Laptop,
  Clock,
  ArrowRight,
} from "lucide-react";
import RepairProcessSection from "./RepairProcessSection";

const repairServices = [
  {
    id: "screen-replacement",
    title: "Screen replacement",
    description:
      "Cracks, unresponsive touch, or display problems? Bring your screen back to life.",
    price: "From $79",
    duration: "Typically 1–2 hours",
    href: "#screen-replacement",
    Icon: Smartphone,
  },
  {
    id: "battery-replacement",
    title: "Battery replacement",
    description:
      "Stay unplugged for longer with a fresh, professionally fitted battery.",
    price: "From $49",
    duration: "Typically 45–90 minutes",
    href: "#battery-replacement",
    Icon: Plus,
  },
  {
    id: "charging-diagnostics",
    title: "Charging & diagnostics",
    description:
      "Charging trouble, water damage, or a mystery issue? We'll find the cause.",
    price: "From $29",
    duration: "Diagnosis in 1–2 days",
    href: "#charging-diagnostics",
    Icon: Wrench,
  },
  {
    id: "laptop-repair",
    title: "Laptop repair",
    description:
      "From sluggish performance to keyboard fixes, put your laptop in expert hands.",
    price: "From $89",
    duration: "Typically 2–5 days",
    href: "#laptop-repair",
    Icon: Laptop,
  },
];
const RepairBody = ({ onOpenForm }) => {
  return (
    <>
      <section className="bg-[#FAFAFA] py-16 px-4 sm:px-6 lg:px-8 font-sans antialiased">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {repairServices.map((service) => {
            const { Icon } = service;

            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-8 flex flex-col justify-between shadow-[0_2px_10px_-3px_rgba(6,81,237,0.04)] hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-xl bg-[#F4F0FA] text-[#6B46C1] flex items-center justify-center mb-8">
                    <Icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-[19px] font-semibold text-gray-900 tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed mb-10">
                    {service.description}
                  </p>
                </div>

                {/* Footer Info */}
                <div>
                  <div className="text-[18px] font-bold text-gray-900 mb-2">
                    {service.price}
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-gray-400 mb-7">
                    <Clock className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                    <span>{service.duration}</span>
                  </div>

                  <a
                    href={service.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenForm(service.title);
                    }}
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-gray-900 hover:text-[#6B46C1] transition-colors group"
                  >
                    <span>Ask about this repair</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <RepairProcessSection />
    </>
  );
};

export default RepairBody;
