"use client";

import { useLang } from "@/lib/i18n";
import { caseHref } from "@/lib/routes";
import { WordReveal } from "@/components/reveal";
import { ProjectRow } from "@/components/project-row";

/**
 * Projects section — the section heading (word-reveal, A2) above the list of
 * ProjectRows. Seven rows: Stride, Theatre of Screams, Gaffel, Portfolio,
 * Fut Squad Lab, Flagvagten, strava-digest. `margin-top: var(--section-gap)`
 * spaces it from the hero (convention #3: section spacing is margin, not
 * padding).
 */
export function Projects() {
  const { t, lang } = useLang();

  return (
    <section id="projects" className="projects container">
      <WordReveal className="projects-title" text={t.projects.sectionTitle} />
      <div className="prow-list">
        <ProjectRow
          index="01"
          id="stride"
          peekSrc="/stride-preview.webp"
          href={caseHref("stride", lang)}
          external={false}
        />
        <ProjectRow
          index="02"
          id="theatreOfScreams"
          peekSrc="/theatre-of-screams-preview.webp"
          href={caseHref("theatre", lang)}
          external={false}
        />
        <ProjectRow
          index="03"
          id="gaffel"
          peekSrc="/gaffel-preview.webp"
          href={caseHref("gaffel", lang)}
          external={false}
        />
        <ProjectRow
          index="04"
          id="portfolio"
          peekSrc="/portfolio-preview.webp"
          href={caseHref("pipeline", lang)}
          external={false}
        />
        <ProjectRow
          index="05"
          id="futSquadLab"
          peekSrc="/fut-squad-lab-preview.webp"
          href="https://github.com/benneknudsen/fut-squad-lab"
        />
        <ProjectRow
          index="06"
          id="flagvagten"
          peekSrc="/flagvagten-preview.webp"
          href="https://github.com/benneknudsen/flagvagten"
        />
        <ProjectRow
          index="07"
          id="stravaDigest"
          peekSrc="/strava-digest-preview.webp"
          href="https://github.com/benneknudsen/strava-digest"
        />
      </div>
    </section>
  );
}
