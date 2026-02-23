import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniel Klečka — Idea maker",
  description:
    "Pomáhám firmám a zakladatelům najít jádro jejich sdělení a přetavit ho v komunikaci, která funguje. Naming, strategie, copywriting, obsahové koncepty.",
  openGraph: {
    title: "Daniel Klečka — Idea maker",
    description:
      "Pomáhám firmám najít ten jeden správný nápad, od kterého se odvíjí vše ostatní.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className="antialiased">{children}</body>
    </html>
  );
}
