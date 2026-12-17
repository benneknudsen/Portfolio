import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { copy, LOCALES, type Lang } from "@/lib/copy";
import { CASES } from "@/lib/routes";

const SITE_URL = "https://benjaminschou.dk";

function isLang(value: string): value is Lang {
  return (LOCALES as readonly string[]).includes(value);
}

function caseUrl(lang: Lang): string {
  return lang === "en" ? `${SITE_URL}/en${CASES.pipeline}` : `${SITE_URL}${CASES.pipeline}`;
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

  const c = copy[locale].casePipeline;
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

export default async function PipelineCasePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();

  const c = copy[locale].casePipeline;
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

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.problemTitle}</h2>
        <p className="case-p">{c.problem}</p>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.layersTitle}</h2>
        <ul className="case-list">
          {c.layers.map((item) => (
            <li key={item.title} className="case-item">
              <h3 className="case-item-title">{item.title}</h3>
              <p className="case-p">{item.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.numbersTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.numbersIntro}</p>
          <ul className="case-list">
            {c.numbers.map((item) => (
              <li key={item.title} className="case-item">
                <h3 className="case-item-title">{item.title}</h3>
                <p className="case-p">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="case-p">{c.numbersNote}</p>
        </div>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.limitsTitle}</h2>
        <ul className="case-list">
          {c.limits.map((item) => (
            <li key={item.title} className="case-item">
              <h3 className="case-item-title">{item.title}</h3>
              <p className="case-p">{item.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.qaTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.qaIntro}</p>
          <ul className="case-list">
            {c.qaItems.map((item) => (
              <li key={item.title} className="case-item">
                <h3 className="case-item-title">{item.title}</h3>
                <p className="case-p">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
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

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.learningTitle}</h2>
        <p className="case-p case-learning">{c.learning}</p>
      </Reveal>

      <Reveal as="section" className="case-section">
        <h2 className="case-h2">{c.creditTitle}</h2>
        <div className="case-body">
          <p className="case-p">{c.credit}</p>
        </div>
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
