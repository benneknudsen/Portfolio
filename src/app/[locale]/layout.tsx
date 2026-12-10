import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { Hanken_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { Providers } from "../providers";
import { Nav } from "@/components/nav";
import { SkipLink } from "@/components/skip-link";
import { copy, LOCALES, type Lang } from "@/lib/copy";

const SITE_URL = "https://benjaminschou.dk";

// Runs before paint to apply the persisted theme. Language is deliberately not
// part of this script anymore: the locale comes from the route, so the server
// HTML is already rendered in the right language and <html lang> is set by this
// layout — nothing to reconcile before paint.
const themeScript = `(function(){try{var t=localStorage.getItem('bk-theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();`;

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

function isLang(value: string): value is Lang {
  return (LOCALES as readonly string[]).includes(value);
}

/** Canonical URL per locale — DA keeps the bare root, EN lives on `/en`. */
function localeUrl(lang: Lang): string {
  return lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
}

/** Person structured data — locality and country only, no personal details. */
function personJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Benjamin Schou Knudsen",
    url: localeUrl(lang),
    jobTitle: copy[lang].hero.metaRole,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Silkeborg",
      addressCountry: "DK",
    },
    sameAs: [
      "https://github.com/benneknudsen",
      "https://www.linkedin.com/in/benjamin-schou-knudsen-b8b685178/",
    ],
    knowsAbout: [
      "React",
      "TypeScript",
      "Next.js",
      "Storybook",
      "AI-assisted development",
    ],
  };
}

// Both locales are prerendered at build time; any other value 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) notFound();

  const { title, description } = copy[locale].meta;
  const url = localeUrl(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        da: localeUrl("da"),
        en: localeUrl("en"),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Benjamin Schou Knudsen",
      locale: locale === "en" ? "en_US" : "da_DK",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: [
        { url: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
        { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${hanken.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
      </head>
      <body>
        <Providers initialLang={locale} t={copy[locale]}>
          <SkipLink />
          <Nav />
          {children}
        </Providers>
        {/* Vercel Analytics is served by the platform at `/_vercel/insights/`,
            so it only loads on a real deployment; a local `next start` would
            404 the script and log a console error. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
