import { about } from "@/data/content";

export default function About() {
  return (
    <section id="o-mne" className="bg-[#F9F8F5] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Text content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block w-8 h-px bg-[#A09C97]" />
              <span className="text-sm tracking-widest uppercase text-[#A09C97]">
                {about.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-[#141414] mb-8">
              {about.headline}
            </h2>

            <div className="space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-[#6B6860] leading-relaxed text-base md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#E2DFD9] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-semibold text-[#141414]">DK</span>
              </div>
              <div>
                <p className="font-semibold text-[#141414]">{about.name}</p>
                <p className="text-sm text-[#A09C97]">{about.role}</p>
              </div>
            </div>
          </div>

          {/* Photo placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-[#E2DFD9] overflow-hidden relative">
              {/* Photo placeholder — replace with <Image> component when photo is ready */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 rounded-full bg-[#D8D4CE] flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-[#A09C97]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-[#A09C97]">{about.photoAlt}</p>
                <p className="text-xs text-[#C0BCB6] mt-1">
                  Sem přijde vaše fotografie
                </p>
              </div>

              {/* Decorative corner detail */}
              <div className="absolute top-6 right-6 w-12 h-12 border-2 border-[#C0BCB6] rounded-full opacity-30" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-lg border border-[#E2DFD9] max-w-[220px]">
              <p className="text-xs text-[#A09C97] mb-1">Specializace</p>
              <p className="text-sm font-semibold text-[#141414] leading-snug">
                Nápady, strategie<br />a komunikace
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
