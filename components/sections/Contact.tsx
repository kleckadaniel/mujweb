import { contact } from "@/data/content";
import ContactForm from "@/components/ui/ContactForm";

export default function Contact() {
  return (
    <section id="kontakt" className="bg-[#F0EDE7] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block w-8 h-px bg-[#A09C97]" />
              <span className="text-sm tracking-widest uppercase text-[#A09C97]">
                {contact.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-[#141414] mb-6">
              {contact.headline}
            </h2>

            <p className="text-lg text-[#6B6860] leading-relaxed mb-10">
              {contact.subheadline}
            </p>

            {/* Direct email */}
            <div className="flex items-center gap-3 p-5 bg-white rounded-2xl border border-[#E2DFD9]">
              <div className="w-10 h-10 rounded-full bg-[#E2DFD9] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-[#6B6860]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs text-[#A09C97] mb-0.5">nebo rovnou na e-mail</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-base font-medium text-[#141414] hover:text-[#6B6860] transition-colors"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            {/* Response time note */}
            <p className="mt-6 text-sm text-[#A09C97]">
              Odpovídám obvykle do 48 hodin.
            </p>
          </div>

          {/* Right: Form */}
          <div className="bg-[#F9F8F5] rounded-2xl p-8 md:p-10 border border-[#E2DFD9]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
