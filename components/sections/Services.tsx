import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="sluzby" className="bg-[#F9F8F5] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-8 h-px bg-[#A09C97]" />
            <span className="text-sm tracking-widest uppercase text-[#A09C97]">
              {services.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-[#141414] mb-6">
            {services.headline}
          </h2>
          <p className="text-lg text-[#6B6860]">{services.intro}</p>
        </div>

        {/* Services list */}
        <div className="divide-y divide-[#E2DFD9]">
          {services.items.map((item) => (
            <div
              key={item.number}
              className="group py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start hover:bg-[#F0EDE7] -mx-6 md:-mx-10 lg:-mx-16 px-6 md:px-10 lg:px-16 transition-colors duration-200 cursor-default"
            >
              {/* Number */}
              <div className="md:col-span-1">
                <span className="text-xs font-mono text-[#A09C97] tracking-wider">
                  {item.number}
                </span>
              </div>

              {/* Problem */}
              <div className="md:col-span-4">
                <h3 className="text-lg md:text-xl font-semibold text-[#141414] leading-snug">
                  {item.problem}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-5">
                <p className="text-[#6B6860] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Output tag */}
              <div className="md:col-span-2 md:text-right">
                <span className="inline-block text-xs font-medium text-[#141414] bg-[#E2DFD9] group-hover:bg-[#D8D4CE] px-3 py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap">
                  {item.output}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 pt-10 border-t border-[#E2DFD9]">
          <p className="text-sm text-[#A09C97] max-w-xl">
            Potřebujete něco jiného? Napište mi — najdeme způsob, jak
            spolupracovat.
          </p>
        </div>
      </div>
    </section>
  );
}
