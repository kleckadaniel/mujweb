# Daniel Klečka — osobní web

Osobní one-page web pro Daniela Klečku (idea maker).

## Technologie

- **Next.js 16** s App Routerem
- **TypeScript**
- **Tailwind CSS v4**
- **Resend** (odesílání e-mailů z kontaktního formuláře)

## Spuštění

```bash
npm install
npm run dev
```

Web běží na [http://localhost:3000](http://localhost:3000).

## Struktura projektu

```
├── app/
│   ├── actions/sendEmail.ts    # Server action pro kontaktní formulář
│   ├── globals.css             # Design tokeny, animace
│   ├── layout.tsx              # Root layout s fonty
│   └── page.tsx                # Hlavní stránka
├── components/
│   ├── layout/                 # Header, Footer
│   ├── sections/               # Hero, Services, WhyMe, About, References, Contact
│   └── ui/                     # Marquee, ContactForm
└── data/
    └── content.ts              # Veškerý obsah webu (editujte zde)
```

## Editace obsahu

Veškerý textový obsah je v `data/content.ts`. Stačí upravit tento jeden soubor — bez zásahu do komponent.

## Kontaktní formulář

Pro odesílání e-mailů je potřeba Resend API klíč:

1. Zkopírujte `.env.local.example` → `.env.local`
2. Doplňte klíč z [resend.com](https://resend.com)
3. Upravte `from:` v `app/actions/sendEmail.ts` na ověřenou doménu

Bez klíče formulář funguje v dev módu (výpis do konzole).

## Přidání fotografie

V `components/sections/About.tsx` nahraďte placeholder `<div>` za `<Image>` z `next/image`:

```tsx
import Image from "next/image";
// ...
<Image src="/foto-daniel.jpg" alt={about.photoAlt} fill className="object-cover" />
```

## Přidání log klientů

1. Vložte soubory do `public/logos/`
2. V `data/content.ts` doplňte `src` k jednotlivým logům
3. V `components/ui/Marquee.tsx` zobrazte `<Image>` místo placeholderů
