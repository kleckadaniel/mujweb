import { whyMe } from "@/data/content";

const icons = {
  strategy: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ),
  ai: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
      />
    </svg>
  ),
  results: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
      />
    </svg>
  ),
};

export default function WhyMe() {
  return (
    <section id="proc-ja" className="bg-[#141414] text-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-8 h-px bg-white/25" />
            <span className="text-sm tracking-widest uppercase text-white/40">
              {whyMe.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight max-w-2xl">
            {whyMe.headline}
          </h2>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-12 divide-y md:divide-y-0 divide-white/10">
          {whyMe.pillars.map((pillar) => (
            <div key={pillar.title} className="py-10 md:py-0">
              {/* Icon */}
              <div className="text-white/40 mb-6">
                {icons[pillar.icon as keyof typeof icons]}
              </div>

              <h3 className="text-xl font-semibold mb-4 text-white">
                {pillar.title}
              </h3>
              <p className="text-white/60 leading-relaxed text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divider quote */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <p className="font-display text-2xl md:text-3xl text-white/80 italic leading-relaxed max-w-3xl">
            &ldquo;Každá dobrá komunikace začíná jednou jasnou myšlenkou. Moje
            práce je tu myšlenku najít.&rdquo;
          </p>
          <p className="mt-4 text-sm text-white/40">Daniel Klečka</p>
        </div>
      </div>
    </section>
  );
}
