import { references } from "@/data/content";
import Marquee from "@/components/ui/Marquee";

export default function References() {
  return (
    <section id="reference" className="bg-[#F9F8F5]">
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-8 h-px bg-[#A09C97]" />
            <span className="text-sm tracking-widest uppercase text-[#A09C97]">
              {references.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-[#141414]">
            {references.headline}
          </h2>
        </div>
      </div>

      {/* Logo marquee */}
      <Marquee />

      {/* Testimonials */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16 pt-16 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {references.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#F0EDE7] rounded-2xl p-8 border border-[#E2DFD9] flex flex-col"
            >
              {/* Quote mark */}
              <div className="text-4xl font-display text-[#C0BCB6] leading-none mb-4 select-none">
                &ldquo;
              </div>

              <p className="text-[#141414] leading-relaxed flex-1">
                {testimonial.quote}
              </p>

              <div className="mt-8 pt-6 border-t border-[#E2DFD9] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#D8D4CE] flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-[#6B6860]">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#141414]">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-[#A09C97]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Add your testimonial CTA card */}
          <div className="bg-transparent rounded-2xl p-8 border border-dashed border-[#C0BCB6] flex flex-col items-center justify-center text-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E2DFD9] flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#A09C97]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </div>
            <p className="text-sm text-[#A09C97]">
              Prostor pro vaši referenci
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
