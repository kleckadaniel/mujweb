import { footer, nav } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="font-display text-2xl font-semibold">{footer.name}</p>
            <p className="text-sm text-white/50 mt-1">{footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-white/40">{footer.copyright}</p>
          <a
            href={`mailto:${footer.email}`}
            className="text-sm text-white/60 hover:text-white transition-colors"
          >
            {footer.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
