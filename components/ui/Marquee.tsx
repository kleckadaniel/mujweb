import { references } from "@/data/content";

export default function Marquee() {
  // Duplicate logos for seamless loop
  const logos = [...references.logos, ...references.logos];

  return (
    <div className="relative overflow-hidden py-10 bg-[#F0EDE7] border-y border-[#E2DFD9]">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F0EDE7] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F0EDE7] to-transparent z-10" />

      <div className="flex animate-marquee w-max">
        {logos.map((logo, index) => (
          <div
            key={`${logo.id}-${index}`}
            className="flex items-center justify-center mx-10 flex-shrink-0"
          >
            {logo.placeholder ? (
              /* Placeholder logo block */
              <div className="flex items-center gap-3 opacity-50">
                <div className="w-8 h-8 rounded bg-[#C0BCB6]" />
                <span className="text-sm font-semibold tracking-wide text-[#A09C97] whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ) : (
              /* Real logo — replace placeholder div with <Image> */
              <div className="h-8 w-32 bg-[#C0BCB6] rounded opacity-50" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
