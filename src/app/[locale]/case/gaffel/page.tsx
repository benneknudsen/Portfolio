import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { GaffelGallery } from "@/components/gaffel-gallery";
import { copy, LOCALES, type Lang } from "@/lib/copy";
import { CASES } from "@/lib/routes";

const SITE_URL = "https://benjaminschou.dk";

function isLang(value: string): value is Lang {
  return (LOCALES as readonly string[]).includes(value);
}

function caseUrl(lang: Lang): string {
  return lang === "en" ? `${SITE_URL}/en${CASES.gaffel}` : `${SITE_URL}${CASES.gaffel}`;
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

  const c = copy[locale].caseGaffel;
  const url = caseUrl(locale);
  const title = `${c.title} — case | Benjamin Schou Knudsen`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: c.lead,
    alternates: {
      canonical: url,
      languages: {
        da: caseUrl("da"),
        en: caseUrl("en"),
      },
    },
    openGraph: {
      title,
      description: c.lead,
      url,
      siteName: "Benjamin Schou Knudsen",
      locale: locale === "en" ? "en_US" : "da_DK",
      type: "website",
    },
  };
}

export default async function GaffelCasePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();

  const c = copy[locale].caseGaffel;
  const backHref = locale === "en" ? "/en#projects" : "/#projects";

  return (
    <main id="main-content" className="case container">
      <Link className="case-back" href={backHref}>
        {c.back}
      </Link>

      <Reveal as="header" className="case-head">
        <span className="kicker">{c.kicker}</span>
        <h1 className="case-title">{c.title}</h1>
        <p className="case-lead">{c.lead}</p>
      </Reveal>

      <Reveal className="case-status">
        <span className="case-status-pill">{c.statusPill}</span>
        <div className="case-status-body">
          <p className="case-status-value">{c.statusValue}</p>
          <p className="case-status-note">{c.statusNote}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.galleryTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.galleryIntro}</p>
          <GaffelGallery />
        </div>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.problemTitle}</h2>
        <p className="case-p">{c.problem}</p>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.designTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.designIntro}</p>
          <ul className="case-list">
            {c.design.map((item) => (
              <li key={item.title} className="case-item">
                <h3 className="case-item-title">{item.title}</h3>
                <p className="case-p">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.codeTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.codeIntro}</p>
          <ul className="case-list">
            {c.code.map((item) => (
              <li key={item.title} className="case-item">
                <h3 className="case-item-title">{item.title}</h3>
                <p className="case-p">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.nextTitle}</h2>
        <p className="case-p">{c.next}</p>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.stackTitle}</h2>
        <ul className="case-stack">
          {c.stack.map((item) => (
            <li key={item} className="case-pill">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <a
        className="case-live"
        href={c.repoHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        {c.repoLabel}
        <span aria-hidden>{"↗\uFE0E"}</span>
      </a>
    </main>
  );
}
