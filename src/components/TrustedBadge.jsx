import { ShieldCheck, Truck, Wrench, MessageCircle } from "lucide-react";

const BADGES = [
  {
    icon: ShieldCheck,
    title: "Quality, guaranteed",
    subtitle: "Tech you can trust. Always.",
  },
  {
    icon: Truck,
    title: "Fast & reliable delivery",
    subtitle: "Your next upgrade, at your door.",
  },
  {
    icon: Wrench,
    title: "Expert repair care",
    subtitle: "Skilled hands. Genuine care.",
  },
  {
    icon: MessageCircle,
    title: "Real people. Real support.",
    subtitle: "Here when you need us.",
  },
];

const TrustBadges = () => {
  return (
    <section className="border-b border-[#ece8f2] bg-white py-8">
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1240px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#ece8f2] md:w-[calc(100%-60px)] xl:w-[calc(100%-100px)]">
        {BADGES.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-3.5 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              {/* Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5f3f8] text-[#6d5d7b]">
                <Icon size={18} strokeWidth={1.75} />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-xs font-bold text-[#25252c]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#77717e]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustBadges;
