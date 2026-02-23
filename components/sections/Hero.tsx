import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#F9F8F5]">
      {/* Subtle background grain texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative line — top left */}
      <div className="absolute top-0 left-0 w-px h-40 bg-gradient-to-b from-[#E2DFD9] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-block w-8 h-px bg-[#A09C97]" />
            <span className="text-sm tracking-widest uppercase text-[#A09C97] font-sans">
              {hero.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] tracking-tight text-[#141414] mb-8">
            {hero.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[#6B6860] leading-relaxed max-w-2xl mb-12">
            {hero.subheadline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={hero.ctaHref}
              className="inline-flex items-center px-8 py-4 bg-[#141414] text-white text-base font-medium rounded-full hover:bg-[#2D2D2D] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              {hero.cta}
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href={hero.secondaryCtaHref}
              className="inline-flex items-center text-base text-[#141414] font-medium border-b border-[#141414] pb-0.5 hover:border-[#6B6860] hover:text-[#6B6860] transition-colors duration-200"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex">
          <span className="text-xs tracking-widest uppercase text-[#A09C97]">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[#A09C97] to-transparent" />
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E2DFD9] to-transparent" />
    </section>
  );
}
