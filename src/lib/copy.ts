/**
 * Pure i18n data: locales, UI copy and word-reveal tokens.
 *
 * No `"use client"` directive on purpose — server components (the root
 * layout's `generateMetadata` and the per-locale OG image) import this module
 * directly. Clients get their copy through the `useLang` hook (`t`) and the
 * word-reveal tokens through `@/lib/i18n`, which re-exports only the tokens
 * and types from this module — never the `copy` object.
 */

export const LOCALES = ["da", "en"] as const;

export type Lang = (typeof LOCALES)[number];

/**
 * UI copy for both languages. DA is the default.
 * Component-facing strings live here so nothing is hardcoded in JSX.
 */
export const copy = {
  da: {
    meta: {
      title: "Benjamin Schou Knudsen — Frontend-udvikler",
      description:
        "Frontend-udvikler med baggrund som multimediedesigner — jeg omsætter visuelle idéer til færdige produkter i React og TypeScript.",
    },
    nav: {
      projects: "Projekter",
      method: "Arbejdsmetode",
      xp: "Erfaring",
      about: "Om mig",
      contact: "Kontakt",
    },
    hero: {
      metaRole: "Frontend-udvikler · React & TypeScript",
      metaLoc: "Silkeborg, Danmark",
      pLead: "Hej, jeg er Benjamin.",
      pRest:
        " Frontend-udvikler med multimediedesigner i rygmarven. Jeg bygger skarpe, visuelle produkter i React og TypeScript — og jeg kører min egen pipeline: jeg specificerer, en kodende model skriver koden, en uafhængig reviewer læser diffen, og jeg bestemmer. Denne side er et af resultaterne.",
      btnWrite: "Skriv til mig",
      btnCopy: "Kopiér e-mail",
      copied: "Kopieret ✓",
      glyphLabel: "Open to work",
      glyphMsg: "ÅBEN FOR JOB",
    },
    aria: {
      nav: "Primær",
      langGroup: "Vælg sprog",
      themeToDark: "Skift til mørkt tema",
      themeToLight: "Skift til lyst tema",
      menuOpen: "Åbn menu",
      menuClose: "Luk menu",
      skip: "Spring til indhold",
    },
    notFound: {
      message: "Siden blev ikke fundet. Den er måske flyttet eller aldrig eksisteret.",
      back: "Tilbage til forsiden",
    },
    error: {
      title: "Noget gik galt",
      message:
        "Siden kunne ikke hentes. Prøv igen — hvis fejlen fortsætter, kan du gå tilbage til forsiden.",
      retry: "Prøv igen",
      back: "Tilbage til forsiden",
    },
    caseStride: {
      kicker: "Case — Stride",
      title: "Stride",
      lead: "En løbetræner der regner rådene ud i stedet for at gætte dem.",
      back: "Tilbage til projekter",
      live: "Se Stride live",
      liveUrl: "https://stride-run.club",
      problemTitle: "Problemet",
      problem:
        "Jeg ville have en coach til mit eget løb, ikke endnu et panel med de samme tal som Strava. Kravet var enkelt: en anbefaling skal kunne forklares. Siger den \"rolig tur\", skal den kunne vise hvilke data der pegede den vej.",
      constraintsTitle: "Begrænsninger",
      constraints: [
        {
          title: "Data bliver i Strava",
          body: "Stride henter aktiviteter via Strava-API'et. Stravas vilkår forbyder at dele data med AI-udbydere, så løbeturene må ikke ende i et kontekstvindue hos en model. Det er en begrænsning der former arkitekturen, ikke en detalje.",
        },
        {
          title: "Rådene skal kunne gentages",
          body: "Samme data ind skal give samme råd ud. Derfor beregnes anbefalingerne af en regelmotor, ikke af en model. Det gør dem forklarlige, testbare og sammenlignelige over tid.",
        },
        {
          title: "Én bruger: mig",
          body: "Jeg tester på min egen telefon og mit eget træningsforløb. Hver ændring bliver vurderet mod et rigtigt løb, ikke mod demodata.",
        },
      ],
      decisionsTitle: "Beslutninger",
      decisions: [
        {
          title: "Regler frem for prompts",
          body: "Belastning, restitution og træningstype er regler med navn og rækkefølge. Når rådet er forkert, kan jeg pege på den regel der er forkert — i stedet for at gætte på om prompten var dårligt formuleret.",
        },
        {
          title: "Readiness som glidende gennemsnit",
          body: "Parathed beregnes som et vægtet, glidende gennemsnit frem for et dagsbillede. En enkelt hård tur skal kunne mærkes uden at vælte tallet, og en langsom omstilling skal kunne ses.",
        },
        {
          title: "Anbefalinger som komponenter",
          body: "Råd leveres som typede blokke der renderes som rigtige React-komponenter — kort, grafer og indsigter — i stedet for en tekstblob. Så kan et råd indeholde en graf uden at nogen skal klippe og lime tekst.",
        },
        {
          title: "Typede blokke gennem zod",
          body: "Anbefalingerne forlader regelmotoren som NDJSON, og hver blok valideres med zod ved grænsen, før den når React. Er blokken ugyldig, rendres den ikke — jeg får en fejl i stedet for et halvt kort på skærmen.",
        },
      ],
      decisionsLink: {
        label: "Typed block-stream",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/typed-block-stream.md",
      },
      measurementsTitle: "Målinger",
      measurementsIntro:
        "Alle tal i denne case er lab-målinger, kørt med Lighthouse CI 0.16 / Lighthouse 13.6 (5 kørsler, median) og axe 4.14 på en lokal produktionsbuild. Kommandoerne ligger i repoet.",
      measurements: [
        {
          title: "Performance",
          body: "Landing og demo havde den laveste score (0,69/0,75), fordi de arbejder på main-threaden i browseren. De øvrige sider ligger omkring 1,0. På /login faldt LCP fra 4,45 s til 0,60 s efter fixet, og Performance gik fra 0,85 til 1,00.",
        },
        {
          title: "Tilgængelighed",
          body: "axe, WCAG A/AA: color-contrast (serious) gik fra 4–31 noder pr. side til 0 på alle sider. Én er tilbage på /login — Strava-brandknappen — og den har jeg accepteret. Tokens --color-red-ink og --color-strava-deep blev indført; brandfarverne er uændrede.",
        },
        {
          title: "Test",
          body: "1462 unit-tests (Vitest) og 22 e2e-tests (Playwright), målt i kørsel 6. november 2026.",
        },
      ],
      measurementsNote:
        "Tallene er fra laboratoriet, ikke feltdata. Jeg har endnu ikke målt rigtige brugeres Core Web Vitals, så de siger noget om builden og intet om netværket hos den enkelte løber.",
      measurementsLink: {
        label: "Målingslog",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/performance/changes.md",
      },
      testTitle: "Teststrategi",
      testIntro: "Jeg tester i to lag, fordi de fanger hver sin slags fejl.",
      testLayers: [
        {
          title: "Vitest — enhedskontrakten",
          body: "Det første lag kører på enheder: reglerne, beregningerne og kontrakten for de typede blokke. Givet de samme aktiviteter skal anbefalingen stadig være den samme, og en blok der ikke validerer, skal afvises.",
        },
        {
          title: "Playwright — flows gennem serveren",
          body: "Det andet lag driver den rigtige app gennem serveren: log ind, se dashboardet og få en anbefaling renderet som blokke. Det fanger sammensætningen, som enhedstestene ikke kan se.",
        },
      ],
      testNotTested:
        "Jeg tester bevidst ikke Strava-OAuth mod det rigtige API, prod-sync eller hvordan motion ser ud. Det første kræver et live login, det andet en produktionsdatabase, og det tredje er en visuel vurdering, som en assertion ikke fanger.",
      testLink: {
        label: "Teststrategien i detaljer",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/test-strategy.md",
      },
      a11yTitle: "Tilgængelighed i praksis",
      a11yItems: [
        {
          title: "Tastatur og fokus",
          body: "Jeg har gennemgået flows med tastaturet: fokus er synligt, og ingen funktion afhænger af hover for at virke.",
        },
        {
          title: "FlipText",
          body: "FlipText beholder en sr-only kopi af teksten og markerer de animerede bogstaver som aria-hidden. Animationen er dekoration; teksten bliver læst én gang, normalt.",
        },
        {
          title: "Reduceret bevægelse",
          body: "Med prefers-reduced-motion stopper animationerne, og indholdet skifter med det samme i stedet for at glide ind.",
        },
      ],
      a11yLimit:
        "Én begrænsning står tilbage: Strava-knappen på /login har en kontrast på 3,4:1. Jeg har beholdt Stravas brandfarve i stedet for at opfinde en godkendt variant; knappen har stadig synlig tekst og tastaturfokus, og det er det eneste axe-fund, der er tilbage.",
      a11yLink: {
        label: "Tilgængelighedsnoter",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/accessibility.md",
      },
      stackTitle: "Stack",
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Recharts", "Strava API", "Vitest", "Playwright", "axe"],
      learningTitle: "Hvad jeg tog med mig",
      learning:
        "At bygge mod en regelmotor tvinger beslutningerne frem: hver regel skal kunne forsvares, og hver undtagelse skal skrives ned. Det er mere arbejde end at kalde en model, og det er derfor rådene kan forklares.",
    },
    caseTheatre: {
      kicker: "Case — Theatre of Screams",
      title: "Theatre of Screams",
      lead: "Et krise-arkiv der behandler Manchester Uniteds 2026/27-sæson som en forensisk undersøgelse, og som opdaterer sig selv når fodbolden gør det.",
      back: "Tilbage til projekter",
      live: "Se Theatre of Screams live",
      liveUrl: "https://theatreofscreams.live",
      problemTitle: "Problemet",
      problem:
        "Manchester Uniteds 2026/27-sæson er så dårlig, at den er blevet underholdning. Jeg ville have ét sted hvor krængeriet står på papir og opdaterer sig selv: nedrykningssandsynligheden, regnskabets tab, tabellen og truppens mindst præsterende spillere. Det fikse svære var, at tallene kun kan ændre sig i to øjeblikke, siden alligevel aldrig må vise forældede tal, og alt skal bygge på officielle data uden budget. Selve layoutet var låst som et OpenDesign-handoff i repoet, før første kodelinje.",
      constraintsTitle: "Betingelserne",
      constraints: [
        {
          title: "Officielle data, nul budget",
          body: "Kilden er Premier Leagues eget PulseLive-feed: stilling, kampprogram og trup, valideret med zod ved grænsen. Der er ingen betalt sports-API bag siden, og feedet kan lagge nogle minutter efter full time, så alt der bygger på det må tåle at blive ventet på.",
        },
        {
          title: "Tallet må aldrig lyve",
          body: "De publicerede tal ændrer sig reelt kun når Uniteds kamp slutter, og når rundens sidste kamp slutter. En kriseside med gårsdagens tal ødelægger pointen, men en poller der kører hele dagen er en omvej for et problem, kampprogrammet allerede besvarer.",
        },
        {
          title: "Galgenhumoren er beregnet",
          body: "Alle de absurde påstande på siden er genereret fra de samme data som layoutet læser, og nedrykningsmodellen er reproduserbar fra en publiceret seed. En dårlig uge flytter grafer og sprog sammen, uden at nogen håndskriver en joke.",
        },
      ],
      decisionsTitle: "Beslutningerne",
      decisions: [
        {
          title: "Én planlagt levering i stedet for en poller",
          body: "Første version pollede hvert 20. minut. Den er erstattet af et regelscript, der udleder det næste øjeblik tal kan ændre sig fra kampprogrammet og planlægger én enkelt QStash-levering til det tidspunkt. En daglig GitHub Actions-watchdog reparerer en besked, der dropper. Deduplikering af planlagte dispatch-forsøg sikrer, at samme forsøg kun udløser én kørsel (theatre-of-screams@1aabcc1, 15. december 2026).",
        },
        {
          title: "Egen model i stedet for andres tal",
          body: "Siden kører sin egen model: 10.000 Poisson-simulerede sæsoner med en publiceret seed, reproducerbar med npm run simulate. Opta og Sky Sports' supercomputere nævnes som reference på siden, ikke kopieret ind. Alternativet var at gætte på andres odds eller bede en model om et tal.",
        },
        {
          title: "SVG i stedet for et chart-bibliotek",
          body: "Nedrykningsgaugen, uret uden sejr, overlevelseskurven og regnskabet er håndbyggede SVG'er uden recharts eller d3. Det er mere kode, men redaktionelle grafer kræver kontrol over typografi og detaljer, som et bibliotek ikke giver.",
        },
      ],
      decisionsLink: {
        label: "Simuleringsscriptet",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/scripts/simulate-season.mjs",
      },
      dataTitle: "Hvordan tallene holder sig aktuelle",
      dataIntro: "Siden er statisk mellem hver matchdag. Opdateringen er en kæde af tre led.",
      data: [
        {
          title: "Næste skiftetidspunkt udledes af kampprogrammet",
          body: "refresh-schedule.mjs er et rent regelscript uden ur: full time plus 130 minutters buffer, en runde er én sammenhængende blok af kickoffs, og QStash kan som maksimum planlægge seks dage frem. Kaldere passerer tiden selv, så reglerne er testbare.",
        },
        {
          title: "Leveringen udløser en gated rebuild",
          body: "QStash rammer /api/dispatch-refresh, hvor serveren verificerer signaturen med en secret, før den validerer payloaden med zod og udløser et repository_dispatch til GitHub (theatre-of-screams@9603f09, 14. december 2026). Workflowet henter PulseLive-feedet, kører npm run simulate, tager check-gaten og committer kun når et tal er flyttet: det er committet, der deployer siden.",
        },
        {
          title: "Watchdog som sikkerhedsnet",
          body: "En GitHub Actions-workflow kører dagligt kl. 06 UTC og reparerer en besked, der dropper. Scheduled workflows kører kun på default branch, så automatikken aktiveres først ved merge, og den første automatiske matchday-opdatering blev en ægte test.",
        },
      ],
      dataNote:
        "Kæden har en pris: dropper en besked uden reparation, står siden med forældede tal til kl. 06. Det er en bevidst afvejning mod en poller, der kører hele dagen for at være opdateret tre minutter før.",
      dataLink: {
        label: "Planlægningsreglerne",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/scripts/lib/refresh-schedule.mjs",
      },
      testTitle: "Teststrategien",
      testIntro: "Logikken er skilt fra UI'et, så det interessante kan testes som enheder.",
      testLayers: [
        {
          title: "node --test over ren logik",
          body: "Tabellen, trupindekset, sæson-fakta, fact-tokens og modelteksterne er rene moduler, testet direkte på TypeScript med node --test. Reglerne for matchday-opdateringen har deres egen suite uden ur: kalderen giver tidspunktet, så outputtet er deterministisk.",
        },
        {
          title: "check-gaten",
          body: "npm run check er tsc --noEmit, eslint, syv test-suiter og en Turbopack-build i én kommando. Ingen af dem merge'r uden en grøn kørsel.",
        },
      ],
      testNotTested:
        "Ingen testsimulering af fodboldens udfald og ingen e2e gennem browseren: matchday-tilstandene verificeres manuelt efter hver runde, og temasiderne er en visuel vurdering, som en assertion ikke fanger.",
      testLink: {
        label: "Testscriptsene i package.json",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/package.json",
      },
      stackTitle: "Stack",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "PulseLive", "Zod", "QStash", "GitHub Actions", "Vercel"],
      learningTitle: "Hvad jeg tog med mig",
      learning:
        "Event-drevet opdatering er billigere at køre og sværere at bygge: en poller er én cron-linje, den planlagte levering er et regelscript, en leveringsplan og et sikkerhedsnet. Prisen er værd, fordi projektet har en udløbsdato: når sæsonen slutter, fryser siden til et arkiv, og den slags projekt betaler ikke for polling i 365 dage.",
    },
    casePipeline: {
      kicker: "Case — Udviklingspipelinen",
      title: "En pipeline der kan vise sit arbejde",
      lead: "Sådan skriver jeg produktionskode med en kodende agent: tre faste roller, en deterministisk gate og hver runde i loggen. Tallene på siden er målte, ikke anslåede.",
      back: "Tilbage til projekter",
      problemTitle: "Udgangspunktet",
      problem:
        "Når en agent skriver koden, flytter spørgsmålet sig fra \"læste nogen den?\" til \"hvad kan gå galt, og hvilken kontrol fanger det?\". Uden et svar på det andet spørgsmål er delegering gætværk — og en agent uden en gate rapporterer gerne succes uden at have ret.",
      layersTitle: "Fem mekanismer",
      layers: [
        {
          title: "Uafhængig reviewer på en anden model",
          body: "Samme model fanger ikke systematisk sine egne blinde pletter. Revieweren kører på en anden model end den kodende, ser kun diffen og svarer APPROVE eller REJECT med begrundelse. Den får ikke forfatterens ræsonnement med, så den kan ikke arve det.",
        },
        {
          title: "Dommeren står uden for rækkevidde",
          body: "Brief-kontrakt, review-kontrakt og fundlog ligger i orkestreringen, ikke i det repo agenten kan skrive i. Agenten kan ikke redigere sin egen dommer.",
        },
        {
          title: "Hver runde står i loggen",
          body: "Hver runde logges med rundenummer, model, verdict og disposition. Merge er ejerens beslutning, og loggen gør det muligt at se hvem der afgjorde hvad.",
        },
        {
          title: "Bevis før dom",
          body: "Test, typecheck og build kører som gate før noget committes. En REJECT er ikke en mening: den skal pege på en kommando hvis output ændrer sig efter rettelsen.",
        },
        {
          title: "Parallelle batches, seriel merge",
          body: "To til tre issues kører ad gangen, hver i sin egen isolerede worktree fra base branch med egen gate. Hvert issue har sin egen uafhængige reviewer på en anden model end koderen, og merge er ejerens beslutning og sker serielt. Hver spec skal have en sektion der hedder Scope, og overlappende filstier afbryder hele batchen. Primær-checkouten skal være ren, fordi den er integrationspunktet. Målt 12. december 2026 over 227 kørsler er coderens median 144 s, p90 540 s, og hele regningen var $0,69, så vægur, ikke penge, er begrænsningen.",
        },
      ],
      numbersTitle: "Skalaen, målt",
      numbersIntro:
        "Hver kørsel logges med model, varighed og antal ændrede linjer. Tallene er ikke overslag — de kan efterprøves linje for linje. Målt 10. december 2026 som et 30-dages vindue.",
      numbers: [
        {
          title: "183 kørsler på 30 dage",
          body: "Koderen og revieweren kører som to separate dele, hver med sin egen kørselslog. Én logfil er én kørsel.",
        },
        {
          title: "Revieweren er den langsomme del",
          body: "Målt over et 30-dages vindue den 10. december 2026 tager QA-delen 161 af 448 minutter runtime, 36 %. En QA-kørsel tager median 170 sekunder mod 99 for koderen. Den langsomme del er også den rigtige prioritering: den er den eneste kontrol der kan sige nej til en ændring der ellers består gaten.",
        },
        {
          title: "1.061 logfiler siden august",
          body: "Filnavnet bærer tidspunkt og model, og indholdet viser varighed og antal ændrede linjer, så en langsom eller bred kørsel kan spores bagefter.",
        },
      ],
      numbersNote:
        "Tallene kommer fra min egen maskine og min egen pipeline. De siger hvad delegering tager i drift — ikke hvor mange fejl der undgås.",
      limitsTitle: "Hvad jeg ikke har målt",
      limits: [
        {
          title: "Reviewerens falsk-positiv-rate på rigtige PR'er",
          body: "Jeg registrerer en disposition på hvert fund: rettet, afvist, bevidst eller irrelevant. Indtil der er omkring tyve sager på rigtige PR'er, kan jeg ikke sige om revieweren fanger de rigtige ting, kun hvad den tager.",
        },
        {
          title: "Fejlraten",
          body: "Jeg har ikke et tal for hvor mange fejl der slipper igennem, sammenlignet med at skrive koden selv. Det kræver et korpus af ægte fejl, og det er det næste jeg bygger.",
        },
      ],
      qaTitle: "Sådan er revieweren målt",
      qaIntro:
        "En reviewer er ikke noget værd før den er målt. Suiten kører 28 cases mod en anden model end koderen, og hver case har et fast facit (verificeret 17. december 2026).",
      qaItems: [
        {
          title: "Rene diffs og én plantet fejl",
          body: "Hver case er en ren diff eller samme diff med én plantet fejl. Begge varianter kører som et fixture-par, så revieweren ikke kan gætte ud fra formen om der er en fejl.",
        },
        {
          title: "Asymmetrisk scoring",
          body: "En falsk accept vejer tungere end en falsk afvisning. At slippe en fejl igennem er værre end at spørge om noget, der godt måtte passere.",
        },
        {
          title: "Tærskler for bestået",
          body: "Suiten består når revieweren scorer mindst 27 af 28 samlet og mindst 13 af 14 på de rene diffs. Policy-delsættet kræver 6 af 6.",
        },
      ],
      stackTitle: "Værktøjer",
      stack: ["Hermes Agent", "OpenCode CLI", "Next.js", "TypeScript", "Vercel"],
      learningTitle: "Hvad jeg tog med",
      learning:
        "Verifikation er ikke en formalitet til sidst — den er det der gør delegering forsvarligt. En agent der skal vise et resultat i stedet for at fortælle at den er færdig, er en anden slags medarbejder end en der får lov at sige \"done\".",
      creditTitle: "Om værktøjet",
      credit:
        "Orkestreringen kører på Hermes Agent, open source fra Nous Research, som jeg har sat op og tunet. Jeg har ikke bygget agenten — jeg har bygget pipelinen omkring den.",
      repoLabel: "Sidens kode på GitHub",
      repoHref: "https://github.com/benneknudsen/Portfolio",
    },
    caseGaffel: {
      kicker: "Case — Gaffel",
      title: "Gaffel",
      lead: "Dansk madplan, indkøb og bonafstemning til én husstand. Designet er færdigt, koden er i gang.",
      back: "Tilbage til projekter",
      statusPill: "Kodefasen",
      statusValue: "Kodewelle 1, datalaget og de tre næste issues (#26, #27 og #28) er merget (gaffel@66b6f8c, 15. december 2026). Copilot, PWA og /inspiration er ikke bygget endnu.",
      statusNote:
        "Designet ligger frosset i repoet som den visuelle sandhed efter OpenDesign. Ugeplanen med indkøbssnapshots, allergenkontrollen og de manuelle ugeboner er merget oven på kodewelle 1 og datalaget (gaffel@66b6f8c, 15. december 2026). Copilot, PWA og /inspiration mangler stadig, og intet er i produktion endnu.",
      galleryTitle: "Ni skærme fra designet",
      galleryIntro:
        "Prototypen er lavet færdig i OpenDesign, før den første kodelinje. Billederne her er taget direkte fra den.",
      galleryCounter: "af",
      galleryPrev: "Forrige skærm",
      galleryNext: "Næste skærm",
      galleryGoTo: "Gå til skærm",
      gallery: {
        items: {
          uge: {
            caption: "Ugeoverblik. Ugens fire retter, prisen pr. ret og balancen mellem dem.",
            alt: "Skærmbillede af ugeoverblikket: terracotta-hero med ordmærket, de fire retter og kurvprisen 198,35 kr.",
          },
          ugestart: {
            caption: "Ugestart. Fire trin: ugen, butikker og aviser, aviserne læst, forslagene.",
            alt: "Skærmbillede af ugestart, trin 1 af 4: uge 46 med aftenerne man, tir, tor og fre valgt, og husstanden 2 voksne plus Sommer.",
          },
          opskrifter: {
            caption: "Opskrifter. 48 retter med søgning, kategorier og tilbudsbadges.",
            alt: "Skærmbillede af opskriftsbanken: søgefelt, kategorichips og retter med pris og tilbud.",
          },
          opskrift: {
            caption: "Opskrift. Ingredienser med status pr. vare, portioner der skalerer, og prisen pr. portion.",
            alt: "Skærmbillede af opskriften på kartoffel-porre-suppe: ingredienslisten med PÅ LISTEN, MANGLER og HAR HJEMME, portionsvælgeren på 3 og priskortet med 24,30 kr. og knappen Start madlavning.",
          },
          kogetilstand: {
            caption: "Kogetilstand. Ét trin ad gangen, et tidsbånd i bunden og en vej tilbage til trinnet.",
            alt: "Skærmbillede af kogetilstanden: trin 1 af 4, »Gør grøntsagerne klar«, instruktionen om kartofler og porrer, og tidsbåndet nederst med fire trin.",
          },
          inspiration: {
            caption: "Inspiration. Ugens spørgsmål, et overrask-mig-forslag og kategoribånd over de samme 48 retter.",
            alt: "Skærmbillede af inspiration: mørk hero med spørgsmålet om hvad vi har lyst til i aften, kategoribånd og suppekort med priser.",
          },
          indkoeb: {
            caption: "Indkøb og bon. Kurven delt i afdelinger, og bonen der skal stemme på øre.",
            alt: "Skærmbillede af indkøb: 9 af 14 varer i kurven for 176,45 kr., afdelinger med afkrydsede varer og en bon der endnu ikke er scannet.",
          },
          setup: {
            caption: "Quick setup. Husstand, butikker og hvilken retning maden skal tage, på tre trin.",
            alt: "Skærmbillede af opsætningen: tre kolonner med husstand og børnefilter, butikker i 8600 Silkeborg og valg af motor.",
          },
          copilot: {
            caption: "Copilot. Samtalen ved siden af den levende uge, med ugens retter og spørgeforslag.",
            alt: "Skærmbillede af copilot: ugens fire retter til venstre, en åbning fra Copilot og forslag som gør fredag billigere.",
          },
        },
      },
      problemTitle: "Problemet",
      problem:
        "Tilbudsaviserne kommer hver uge, og madplanen bliver lavet i hovedet eller på et stykke papir. Så følger en indkøbsliste der ikke hænger sammen med ugens tilbud, og en bon hvor ingen bagefter kan se hvad der var mad og hvad der var alt muligt andet. Jeg ville have ét sted hvor ugen, kurven og bonen hænger sammen, til én husstand.",
      designTitle: "Designet",
      designIntro:
        "Ni skærme på et fælles tokensæt, med mine egne uger, butikker og boner som data. Prototypen er den visuelle sandhed, og enhver designændring går gennem OpenDesign, ikke gennem en editor.",
      design: [
        {
          title: "Redaktionel retning",
          body: "Varmt terracotta, pergament og espressoblæk. Typografien bærer fladen, og strukturen kommer fra 1px-linjer og luft i stedet for bokse og rammer.",
        },
        {
          title: "Tokens i bunden",
          body: "Farver, typografi og spacing ligger i ét tokenlag som både prototypen og Next-appen læser. Ingen hex-koder i komponenterne.",
        },
        {
          title: "Ægte data",
          body: "Ugen, butikkerne, priserne og bonerne er mine egne. Prototypen viser rigtige beløb, ikke pladsholdere.",
        },
      ],
      codeTitle: "Kodefasen",
      codeIntro:
        "Koden er en 1:1-port af prototypen, skærm for skærm, med typesikkerhed og et grønt build som gate på hver pull request.",
      code: [
        {
          title: "Stillads og CI",
          body: "Next.js 16 med App Router, TypeScript strict og tokenlaget porteret til globale CSS-lag. CI kører tsc og build på hver PR, og det er merget.",
        },
        {
          title: "Inspiration og copilot mangler",
          body: "Datalaget med server-side SQLite, import, opsætning og egne opskrifter er merget. Tilbage står inspiration og copilot som designprincip og eksplicit tilvalg — copiloten er ikke bygget endnu.",
        },
        {
          title: "Ingen testsuite endnu",
          body: "E2E venter til flows er stabile. Indtil da er gaten typesikkerhed og et grønt build, ikke en testfil der ikke findes.",
        },
      ],
      nextTitle: "Hvad der mangler",
      next: "Inspiration og copilot, E2E på de flows der er stabile, og den første uge hvor kurven og bonen stemmer på øre i koden og ikke kun i designet.",
      stackTitle: "Værktøjer",
      stack: ["Next.js 16", "TypeScript", "OpenDesign", "CSS-tokens", "GitHub Actions"],
      repoLabel: "Koden på GitHub",
      repoHref: "https://github.com/benneknudsen/gaffel",
    },
    projects: {
      sectionTitle: "Projekter",
      tapAgain: "Tryk igen for at åbne siden",
      stride: {
        title: "Stride",
        desc: "Løbetræneren forbinder til Strava og bygger sine anbefalinger på en deterministisk regelmotor — samme data giver samme råd, og ingen model ser dine ture. Anbefalingerne leveres som typede blokke, der renderer rigtige React-komponenter: grafer, kort og indsigter direkte i dashboardet.",
        facts: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Strava"],
        marquee:
          "Regelmotor · Typede blokke · Strava-sync · Recharts · Drizzle ORM",
        peekLabel: "Stride — regelbaseret løbetræner",
        status: "live",
      },
      theatreOfScreams: {
        title: "Theatre of Screams",
        desc: "Et redaktionelt data-dashboard der behandler Manchester Uniteds katastrofale 2026/27-sæson som en forensisk kriseundersøgelse: live Premier League-data fra PulseLive, 10.000 Poisson-simuleringer og SVG-grafik bygget uden et chart-bibliotek. Siden opdaterer sig selv efter hver matchdag via QStash.",
        facts: ["Next.js 16", "TypeScript", "PulseLive", "SVG", "QStash"],
        marquee:
          "Krisearkiv · Live PL-data · Poisson-simulering · SVG-grafik · QStash-refresh",
        peekLabel: "Theatre of Screams — Uniteds krisearkiv",
        status: "live",
      },
      gaffel: {
        title: "Gaffel",
        desc: "Dansk madplan-, tilbuds- og indkøbsapp til én husstand: fire aftener, én kurv og en bon der skal stemme på øre. Designet er færdigt og leveret som ni skærme i OpenDesign. Datalaget er på plads, mens inspiration og copilot mangler — copilot som designprincip og eksplicit tilvalg, ikke en bygget funktion. Intet er i produktion endnu.",
        facts: ["Next.js 16", "TypeScript", "OpenDesign", "CSS-tokens"],
        marquee:
          "Madplan · Tilbudsaviser · Indkøbsliste · Bonafstemning · OpenDesign",
        peekLabel: "Gaffel — madplan til én husstand",
        status: "kodefase",
      },
      portfolio: {
        title: "Portfolio",
        desc: "Jeg har bygget denne side med AI som makker. En kodende model skriver koden, Hermes orkestrerer, Vercel deployer. Du kigger allerede på resultatet. Casen beskriver pipelinen bag.",
        facts: ["Next.js 16", "TypeScript", "Tailwind CSS", "Vercel", "AI-agenter"],
        marquee:
          "AI-drevet · Design handoff · OpenCode · Hermes Agent · Vercel",
        peekLabel: "Portfolio — bygget af agenter",
        status: "live",
      },
      flagvagten: {
        title: "Flagvagten",
        desc: "Dansk flag-app til iOS, der husker at hejse og fire Dannebrog efter solopgang og solnedgang på din lokation. Kender flagdagene, halv stang og de grønlandske og færøske flag — med live-status via widget og Live Activity på iPhone.",
        facts: ["React Native", "Expo SDK 57", "TypeScript", "NativeWind", "EAS"],
        marquee:
          "Dannebrog · Solopgang/solnedgang · Flagdage · Halv stang · Live Activity · Expo · Skia",
        peekLabel: "Flagvagten — dansk flag-app",
        status: "på hold",
      },
      futSquadLab: {
        title: "Fut Squad Lab",
        desc: "Et værktøj jeg byggede til mig selv for at spare tid, når jeg spillede FIFA. Det var tænkt til at løse Squad Building Challenges ud fra det lager, jeg allerede havde i klubben — én challenge ad gangen, uden at sende noget selv. Det blev aldrig færdigt og vedligeholdes ikke længere, efter jeg stoppede med EA SPORTS FC Ultimate Team. Koden er stadig åben under MIT.",
        facts: ["JavaScript", "Chrome Extension", "MIT", "Vitest"],
        marquee:
          "SBC-solver · Eget klub-lager · Ingen backend · Kører offline · MIT",
        peekLabel: "Fut Squad Lab — SBC-solver til FIFA (arkiveret)",
        status: "arkiveret",
      },
      stravaDigest: {
        title: "strava-digest",
        desc: "Et lille CLI-værktøj jeg byggede til mig selv: det omdanner en Strava-eksport på 22 MB GPS-data til én kompakt træningsrapport — splits, pulsdrift, zoner og tendenser — som en agent kan læse på cirka 14.000 tokens. Det er 454× mindre på mit eget eksport med 196 løb.",
        facts: ["TypeScript", "Node 22", "CLI", "Ingen backend"],
        marquee:
          "Strava-eksport · Kompakt digest · Splits · HR-drift · Zoner · CLI",
        peekLabel: "strava-digest — kompakt træningsdigest",
        status: "v1.0.3",
      },
    },
    method: {
      kicker: "02 — Arbejdsmetode",
      lead: {
        before: "Metoden bag arbejdet her er struktureret AI-assisteret udvikling, og ",
        linkHref: "/case/pipeline",
        linkText: "casen om pipelinen",
        after:
          " beskriver værktøjerne, målingerne og credit bag den. En orkestrator driver flowet fra issue til deploy, en kodende model skriver koden, og en uafhængig reviewer på en anden model læser diffen; merge er ejerens beslutning. Jeg kører to adskilte profiler, en til udvikling og en til privat, så kontekst og rutiner ikke blander sig, og jeg har bygget denne portfolio med metoden.",
      },
      steps: [
        {
          label: "#1 Husk",
          title: "Kontekst der hænger sammen",
          paragraph:
            "Arbejdet husker på tværs af sessioner: projekter, præferencer og tidligere løsninger ligger samlet pr. profil, så konteksten ikke flyder sammen, og jeg aldrig starter forfra.",
          pills: ["kontekst pr. profil", "projekter og præferencer", "tidligere løsninger"],
        },
        {
          label: "#2 Planlæg",
          title: "Specifikation før kode",
          paragraph:
            "Alt arbejde starter som et issue med specifikation og acceptkriterier før kode. Kravene og gaten skrives ned, før nogen skriver kode, og resultatet kan bagefter holdes op mod det, issuet krævede — i stedet for at prøve det og se, om det føles rigtigt.",
          pills: ["GitHub issues", "specifikation og acceptkriterier", "gate før kode"],
        },
        {
          label: "#3 Deleger",
          title: "Parallelle moduler, seriel merge",
          paragraph:
            "Jeg lader aldrig orkestratoren skrive kode selv. Den læser issuet og delegerer til en kodende model. Uafhængige moduler kører parallelt i isolerede git-worktrees, én opgave pr. gren, og merge sker serielt gennem gaten — så hovedcheckouten forbliver urørt, mens arbejdet står på.",
          pills: ["kodende model", "parallel udførelse", "seriel merge"],
        },
        {
          label: "#4 Verificer",
          title: "Gate og uafhængigt review",
          paragraph:
            "Efter hver opgave kører den deterministiske kvalitetsgate: build, lint, typecheck og tests, hvor projektet har dem. Derudover kører et uafhængigt review af diffen før merge (APPROVE/REJECT): revieweren er en anden model end den, der skrev koden, ser kun diffen og kan ikke arve forfatterens ræsonnement. Kun ændringer, der består hele kæden, bliver committet — og merge er ejerens beslutning. Ingen undtagelser.",
          pills: ["build", "lint", "typecheck", "tests"],
        },
        {
          label: "#5 Lever",
          title: "Fra issue til produktion",
          paragraph:
            "Fra issue til produktion uden manuelle greb: læs, specifikation, delegering, gate, review og commit kører i ét flow, og mergen venter bevidst på gaten og det uafhængige review. Når PR'en er merged, deployer Vercel automatisk. Jeg tjekker resultatet på det, serveren faktisk udleverer — ikke på et grønt build. Min rolle er at bestemme og godkende.",
          pills: ["GitHub issues", "conventional commits", "auto-deploy"],
        },
      ],
      selfNote: {
        label: "Hvad der stadig er mit",
        body: "Jeg vælger trade-offs, læser hver diff og bestemmer om den er god nok. Den kodende model foreslår, jeg afviser. Den vigtigste regel har jeg selv sat: den model, der skriver koden, må aldrig bedømme den. En anden model læser diffen read-only og svarer APPROVE eller REJECT, og bliver den afvist, går indvendingerne ordret tilbage til den, der skrev koden. Reglen findes, fordi den, der har skrevet fejlen, er den dårligste til at se den — og fordi et grønt build ikke er det samme som rigtig kode. Det er en beslutning om tillid, ikke om teknik.",
      },
      stats: [
        { value: "Flow", label: "fra issue til deploy" },
        { value: "Kode", label: "skrevet af en kodende model" },
        { value: "Review", label: "en anden model læser diffen" },
        { value: "Gate", label: "build, lint, typecheck og tests" },
      ],
    },
    experience: {
      kicker: "03 — Erfaring",
      rows: [
        {
          period: "Jan 2022 — Okt 2026",
          role: "Frontend-udvikler",
          company: "Dayli (tidl. Minetilbud & AVIOU)",
          note: "Startede hos AVIOU, som blev opkøbt af Minetilbud og senere samlet under Dayli-brandet. Byggede og vedligeholdt publisher-platformen og digitale kataloger i React, TypeScript og Storybook — genanvendelige komponenter, skabeloner og kundedialogen om tekniske tilpasninger. Ansættelsen ophørte pr. 31. oktober 2026, da Dayli lukkede kontoret i Silkeborg.",
        },
        { period: "aug. — okt. 2021", role: "Frontend-udvikler, praktik", company: "Web2Media" },
        { period: "2022", role: "PBA i webudvikling", company: "Erhvervsakademi Aarhus" },
        { period: "2020", role: "Multimediedesigner", company: "Erhvervsakademi Aarhus" },
      ],
    },
    about: {
      kicker: "04 — Om mig",
      lead: [
        "Når jeg ikke bygger digitale løsninger, spiller jeg helst spil, der gør livet lidt sværere, end det behøver at være — Dark Souls, Elden Ring, Sekiro og senest Silksong er alle klaret. Ellers følger jeg fodbold og ser stadig Manchester United, efterhånden mest af ren stædighed. Jeg holder styr på mine film på ",
        { label: "Letterboxd", href: "https://letterboxd.com/benneknudsen/" },
        " og mine spil på ",
        { label: "Backloggd", href: "https://backloggd.com/u/benneknudsen/" },
        ".",
      ],
      badges: [],
    },
    footer: {
      kicker: "05 — Kontakt",
      email: "benjaschou12@icloud.com",
      copied: "Kopieret ✓",
      copyAria: "Kopiér e-mailadresse",
      copyright: "© 2026 Benjamin Schou Knudsen",
      linkedin: "LinkedIn",
      linkedinUrl:
        "https://www.linkedin.com/in/benjamin-schou-knudsen-b8b685178/",
      github: "GitHub",
      githubUrl: "https://github.com/benneknudsen",
      availability:
        "Åben for frontendroller i React og TypeScript i Silkeborg, Aarhus og omegn.",
    },
  },
  en: {
    meta: {
      title: "Benjamin Schou Knudsen — Frontend Developer",
      description:
        "Frontend developer with a background in multimedia design — I turn visual ideas into finished products in React and TypeScript.",
    },
    nav: {
      projects: "Projects",
      method: "Method",
      xp: "Experience",
      about: "About",
      contact: "Contact",
    },
    hero: {
      metaRole: "Frontend developer · React & TypeScript",
      metaLoc: "Silkeborg, Denmark",
      pLead: "Hi, I'm Benjamin.",
      pRest:
        " Frontend developer with multimedia design in my bones. I build sharp, visual products in React and TypeScript — and I run my own pipeline: I specify, a coding model writes the code, an independent reviewer reads the diff, and I decide. This site is one of the results.",
      btnWrite: "Get in touch",
      btnCopy: "Copy email",
      copied: "Copied ✓",
      glyphLabel: "Open to work",
      glyphMsg: "OPEN TO WORK",
    },
    aria: {
      nav: "Primary",
      langGroup: "Select language",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      skip: "Skip to content",
    },
    notFound: {
      message: "Page not found. It may have been moved or never existed.",
      back: "Back to the front page",
    },
    error: {
      title: "Something went wrong",
      message:
        "The page could not be loaded. Try again — if the error persists, go back to the front page.",
      retry: "Try again",
      back: "Back to the front page",
    },
    caseStride: {
      kicker: "Case — Stride",
      title: "Stride",
      lead: "A running coach that works the advice out instead of guessing at it.",
      back: "Back to projects",
      live: "See Stride live",
      liveUrl: "https://stride-run.club",
      problemTitle: "The problem",
      problem:
        "I wanted a coach for my own running, not another panel with the same numbers Strava already shows. The requirement was simple: a recommendation has to be explainable. If it says \"easy run\", it should be able to show which data pointed that way.",
      constraintsTitle: "Constraints",
      constraints: [
        {
          title: "Data stays in Strava",
          body: "Stride pulls activities in through the Strava API. Strava's terms forbid sharing that data with AI providers, so runs must never end up in a model's context window. That is a constraint that shapes the architecture, not a detail.",
        },
        {
          title: "Advice has to be repeatable",
          body: "Same data in has to give the same advice out. That is why the recommendations are computed by a rules engine, not a model. It makes them explainable, testable and comparable over time.",
        },
        {
          title: "One user: me",
          body: "I test on my own phone and my own training. Every change gets judged against a real training block, not demo data.",
        },
      ],
      decisionsTitle: "Decisions",
      decisions: [
        {
          title: "Rules instead of prompts",
          body: "Load, recovery and session type are rules with names and an order. When the advice is wrong I can point at the rule that is wrong, instead of guessing whether the prompt was badly worded.",
        },
        {
          title: "Readiness as a moving average",
          body: "Readiness is a weighted moving average rather than a picture of the day. One hard session should register without collapsing the number, and a slow shift should be visible.",
        },
        {
          title: "Advice as components",
          body: "Recommendations arrive as typed blocks that render real React components — cards, charts and insights — instead of a text blob. A piece of advice can contain a chart without anyone cutting and pasting text.",
        },
        {
          title: "Typed blocks through zod",
          body: "Recommendations leave the rules engine as NDJSON, and every block is validated with zod at the boundary before it reaches React. If the block is invalid, it is not rendered — I get an error instead of half a card on screen.",
        },
      ],
      decisionsLink: {
        label: "Typed block-stream",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/typed-block-stream.md",
      },
      measurementsTitle: "Measurements",
      measurementsIntro:
        "Every number in this case is a lab measurement, run with Lighthouse CI 0.16 / Lighthouse 13.6 (five runs, median) and axe 4.14 against a local production build. The commands are in the repository.",
      measurements: [
        {
          title: "Performance",
          body: "The landing page and demo had the lowest score (0.69/0.75) because they do their work on the client-side main thread. The other pages sit around 1.0. On /login, LCP dropped from 4.45 s to 0.60 s after the fix, and Performance went from 0.85 to 1.00.",
        },
        {
          title: "Accessibility",
          body: "axe, WCAG A/AA: color-contrast (serious) went from 4–31 nodes per page to 0 on every page. One remains on /login — the Strava brand button — and I accepted it. The --color-red-ink and --color-strava-deep tokens were added; the brand colours themselves are unchanged.",
        },
        {
          title: "Tests",
          body: "1462 unit tests (Vitest) and 22 end-to-end tests (Playwright), measured in the run on 6 November 2026.",
        },
      ],
      measurementsNote:
        "These are lab numbers, not field data. I have not measured real users' Core Web Vitals yet, so they describe the build and say nothing about the network of any individual runner.",
      measurementsLink: {
        label: "Measurement log",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/performance/changes.md",
      },
      testTitle: "Test strategy",
      testIntro: "I test in two layers because they catch different kinds of failure.",
      testLayers: [
        {
          title: "Vitest — the unit contract",
          body: "The first layer runs on units: the rules, the calculations and the contract for the typed blocks. Given the same activities, the advice should still be the same, and a block that does not validate should be rejected.",
        },
        {
          title: "Playwright — flows through the server",
          body: "The second layer drives the real app through the server: sign in, see the dashboard and get a recommendation rendered as blocks. It catches the wiring that unit tests cannot see.",
        },
      ],
      testNotTested:
        "I deliberately do not test the live Strava OAuth flow, production sync, or how the motion looks. The first needs a real login, the second a production database, and the third is a visual judgement that an assertion does not capture.",
      testLink: {
        label: "The test strategy in detail",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/test-strategy.md",
      },
      a11yTitle: "Accessibility in practice",
      a11yItems: [
        {
          title: "Keyboard and focus",
          body: "I worked through the flows with the keyboard: focus is visible, and nothing depends on hover to work.",
        },
        {
          title: "FlipText",
          body: "FlipText keeps a screen-reader-only copy of the text and marks the animated letters as aria-hidden. The animation is decoration; the text is read once, normally.",
        },
        {
          title: "Reduced motion",
          body: "With prefers-reduced-motion, the animations stop and the content switches instantly instead of sliding in.",
        },
      ],
      a11yLimit:
        "One limitation remains: the Strava button on /login has a contrast ratio of 3.4:1. I kept Strava's brand colour rather than invent an approved variant; the button still has visible text and keyboard focus, and it is the only axe finding left.",
      a11yLink: {
        label: "Accessibility notes",
        href: "https://github.com/benneknudsen/stride/blob/main/docs/case/accessibility.md",
      },
      stackTitle: "Stack",
      stack: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Recharts", "Strava API", "Vitest", "Playwright", "axe"],
      learningTitle: "What I took away",
      learning:
        "Building against a rules engine forces the decisions into the open: every rule has to be defensible and every exception has to be written down. It is more work than calling a model, and it is why the advice can be explained.",
    },
    caseTheatre: {
      kicker: "Case — Theatre of Screams",
      title: "Theatre of Screams",
      lead: "A crisis archive that treats Manchester United's 2026/27 season as a forensic investigation, and updates itself when the football does.",
      back: "Back to projects",
      live: "See Theatre of Screams live",
      liveUrl: "https://theatreofscreams.live",
      problemTitle: "The problem",
      problem:
        "Manchester United's 2026/27 season has become entertainment. I wanted one place where the humiliation is on paper and updates itself: the relegation probability, the financial damage, the table and the squad's least effective players. What made it hard: the numbers can only change at two moments, the page must never show stale ones, and everything runs on official data with no budget. The design was locked as an OpenDesign handoff in the repo before the first line of code.",
      constraintsTitle: "The constraints",
      constraints: [
        {
          title: "Official data, no budget",
          body: "The source is the Premier League's own PulseLive feed: table, fixtures and squad, validated with zod at the boundary. No paid sports API sits behind the site, and the feed can lag a few minutes after full time, so anything built on it has to tolerate waiting.",
        },
        {
          title: "The number must never lie",
          body: "The published numbers really change only when United's match ends and when the round's last match ends. A crisis page with yesterday's numbers kills the joke, but a poller that runs all day is a detour around a question the fixture list already answers.",
        },
        {
          title: "The gallows humour is computed",
          body: "Every absurd claim on the page is generated from the same data the layout reads, and the relegation model is reproducible from a published seed. A bad week moves the graphs and the wording together, with nobody hand-writing a joke.",
        },
      ],
      decisionsTitle: "The decisions",
      decisions: [
        {
          title: "One scheduled delivery instead of a poller",
          body: "The first version polled every 20 minutes. A rules script replaced it: it derives the next moment the numbers can change from the fixture list and schedules a single QStash delivery to that moment. A daily GitHub Actions watchdog repairs a message that drops. Deduplication of scheduled dispatch attempts ensures that the same attempt only triggers one run (theatre-of-screams@1aabcc1, 15 December 2026).",
        },
        {
          title: "A model of our own instead of someone else's numbers",
          body: "The site runs its own model: 10,000 Poisson-simulated seasons from a published seed, reproducible with npm run simulate. Opta's and Sky Sports' supercomputers are cited on the page as a reference, not copied in. The alternative was guessing at other people's odds or asking a model for a number.",
        },
        {
          title: "SVG instead of a charting library",
          body: "The relegation gauge, the winless clock, the survival curve and the ledger are hand-built SVGs with no recharts or d3. It is more code, but editorial charts need control over typography and detail that a library does not give.",
        },
      ],
      decisionsLink: {
        label: "The simulation script",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/scripts/simulate-season.mjs",
      },
      dataTitle: "How the numbers stay current",
      dataIntro: "The page is static between matchdays. The refresh is a chain of three links.",
      data: [
        {
          title: "The next change moment is derived from the fixture list",
          body: "refresh-schedule.mjs is a pure rules module with no clock: full time plus a 130-minute buffer, a round is one contiguous block of kickoffs, and QStash can schedule at most six days out. Callers pass the time themselves, so the rules are testable.",
        },
        {
          title: "The delivery triggers a gated rebuild",
          body: "QStash hits /api/dispatch-refresh, where the server verifies the signature with a secret before it validates the payload with zod and fires a repository_dispatch to GitHub (theatre-of-screams@9603f09, 14 December 2026). The workflow pulls the PulseLive feed, runs npm run simulate, takes the check gate and commits only when a number moved: that commit is what deploys the page.",
        },
        {
          title: "A watchdog as the safety net",
          body: "A GitHub Actions workflow runs daily at 06 UTC and repairs a message that drops. Scheduled workflows only run on the default branch, so the automation armed at merge, and the first automatic matchday refresh became a real test.",
        },
      ],
      dataNote:
        "The chain has a price: if a message drops unrepaired, the page carries stale numbers until 06:00. That is a deliberate trade against a poller that runs all day to be current three minutes sooner.",
      dataLink: {
        label: "The scheduling rules",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/scripts/lib/refresh-schedule.mjs",
      },
      testTitle: "The test strategy",
      testIntro: "The logic is separated from the UI, so the interesting parts test as units.",
      testLayers: [
        {
          title: "node --test over pure logic",
          body: "The league table, the squad index, season facts, fact tokens and model copy are pure modules, tested directly on TypeScript with node --test. The matchday-refresh rules have their own clock-free suite: the caller supplies the time, so output is deterministic.",
        },
        {
          title: "The check gate",
          body: "npm run check is tsc --noEmit, eslint, seven test suites and a Turbopack build in one command. Nothing merges without a green run.",
        },
      ],
      testNotTested:
        "No simulation of football's outcomes and no browser e2e: the matchday states are verified manually after each round, and the theme surfaces are a visual judgement an assertion cannot make.",
      testLink: {
        label: "The test scripts in package.json",
        href: "https://github.com/benneknudsen/theatre-of-screams/blob/main/package.json",
      },
      stackTitle: "Stack",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "PulseLive", "Zod", "QStash", "GitHub Actions", "Vercel"],
      learningTitle: "What I took away",
      learning:
        "Event-driven refresh is cheaper to run and harder to build: a poller is one cron line, the scheduled delivery is a rules module, a delivery schedule and a safety net. The price is worth it because the project has an expiry date: when the season ends, the page freezes into an archive, and that kind of project does not pay for polling for 365 days.",
    },
    casePipeline: {
      kicker: "Case — The build pipeline",
      title: "A pipeline that can show its work",
      lead: "This is how I write production code with a coding agent: three fixed roles, a deterministic gate, and every round in the log. The numbers on this page are measured, not estimated.",
      back: "Back to projects",
      problemTitle: "The starting point",
      problem:
        "When an agent writes the code, the question moves from \"did anyone read it?\" to \"what can go wrong, and which check catches that?\". Without an answer to the second question, delegation is guesswork — and an agent without a gate will happily report success without being right.",
      layersTitle: "Five mechanisms",
      layers: [
        {
          title: "An independent reviewer on a different model",
          body: "The same model does not systematically catch its own blind spots. The reviewer runs on a different model than the coder, sees only the diff, and answers APPROVE or REJECT with a reason. It never gets the author's reasoning, so it cannot inherit it.",
        },
        {
          title: "The judge sits out of reach",
          body: "The brief contract, the review contract and the findings log live in the orchestration, not in the repository the agent can write to. The agent cannot edit its own judge.",
        },
        {
          title: "Every round is in the log",
          body: "Every round is logged with a round number, model, verdict and disposition. Merge is the owner's decision, and the log makes it possible to see who decided what.",
        },
        {
          title: "Proof before verdict",
          body: "Tests, typecheck and build run as a gate before anything is committed. A REJECT is not an opinion: it has to point at a command whose output changes after the fix.",
        },
        {
          title: "Parallel batches, serial merge",
          body: "Two to three issues run at once, each in its own isolated worktree off the base branch with its own gate. Each issue gets its own independent reviewer on a different model than the coder, and merge is the owner's decision and happens serially. Every spec must have a section called Scope, and overlapping file paths abort the whole batch. The primary checkout must be clean, because it is the integration point. Measured 12 December 2026 across 227 runs, the coder's median is 144 s, p90 540 s, and the whole bill was $0.69, so wall-clock, not money, is the constraint.",
        },
      ],
      numbersTitle: "The scale, measured",
      numbersIntro:
        "Every run is logged with model, duration and changed lines. These are not estimates — they can be checked line by line. Measured 10 December 2026 as a 30-day window.",
      numbers: [
        {
          title: "183 runs in 30 days",
          body: "The coder and the reviewer run as separate legs, each with its own run log. Each log file is one run.",
        },
        {
          title: "The reviewer is the slow part",
          body: "In a 30-day window measured on 10 December 2026, the QA leg takes 161 of 448 minutes of runtime, 36 %. A QA run takes a median 170 seconds versus 99 for the coder. The slow part is also the right priority: it is the only check that can say no to a change that would otherwise pass the gate.",
        },
        {
          title: "1,061 log files since August",
          body: "Each file is named with the timestamp and the model, and carries the duration and the changed lines, so a slow or broad run can be traced afterwards.",
        },
      ],
      numbersNote:
        "The numbers come from my own machine and my own pipeline. They say what delegation takes to run — not how many defects it prevents.",
      limitsTitle: "What I have not measured",
      limits: [
        {
          title: "The reviewer's false-positive rate on real PRs",
          body: "I record a disposition on every finding: fixed, rejected, intentional or irrelevant. Until there are around twenty cases on real PRs, I cannot say whether the reviewer catches the right things, only what it takes.",
        },
        {
          title: "The defect rate",
          body: "I have no number for how many defects slip through compared with writing the code myself. That needs a corpus of real defects, and it is the next thing I am building.",
        },
      ],
      qaTitle: "How the reviewer is measured",
      qaIntro:
        "A reviewer is worth nothing until it is measured. The suite runs 28 cases against a different model than the coder, and each case has a fixed answer (verified 17 December 2026).",
      qaItems: [
        {
          title: "Clean diffs and one planted error",
          body: "Each case is a clean diff or the same diff with one planted error. Both variants run as a fixture pair, so the reviewer cannot guess from the shape whether a defect is there.",
        },
        {
          title: "Asymmetric scoring",
          body: "A false accept weighs heavier than a false reject. Letting a defect through is worse than asking about something that could have passed.",
        },
        {
          title: "Pass thresholds",
          body: "The suite passes when the reviewer scores at least 27 of 28 overall and at least 13 of 14 on the clean diffs. The policy subset requires 6 of 6.",
        },
      ],
      stackTitle: "Tools",
      stack: ["Hermes Agent", "OpenCode CLI", "Next.js", "TypeScript", "Vercel"],
      learningTitle: "What I took away",
      learning:
        "Verification is not a formality at the end — it is what makes delegation defensible. An agent that has to show a result instead of reporting that it is done is a different kind of colleague from one that is allowed to say \"done\".",
      creditTitle: "About the tooling",
      credit:
        "The orchestration runs on Hermes Agent, open source from Nous Research, which I set up and tuned. I did not build the agent — I built the pipeline around it.",
      repoLabel: "The code for this site on GitHub",
      repoHref: "https://github.com/benneknudsen/Portfolio",
    },
    caseGaffel: {
      kicker: "Case — Gaffel",
      title: "Gaffel",
      lead: "Danish meal planning, shopping and receipt reconciliation for one household. The design is finished, the code is in progress.",
      back: "Back to projects",
      statusPill: "Code phase",
      statusValue: "Code wave 1, the data layer and the next three issues (#26, #27 and #28) are merged (gaffel@66b6f8c, 15 December 2026). Copilot, the PWA and /inspiration are still missing.",
      statusNote:
        "The design sits frozen in the repo as the visual source of truth after OpenDesign. The weekly plan with shopping snapshots, the allergen check and manual weekly receipts are merged on top of code wave 1 and the data layer (gaffel@66b6f8c, 15 December 2026). Copilot, the PWA and /inspiration are still missing, and nothing is in production yet.",
      galleryTitle: "Nine screens from the design",
      galleryIntro:
        "The prototype was finished in OpenDesign before the first line of code. The images here are taken straight from it.",
      galleryCounter: "of",
      galleryPrev: "Previous screen",
      galleryNext: "Next screen",
      galleryGoTo: "Go to screen",
      gallery: {
        items: {
          uge: {
            caption: "Weekly overview. The week's four dishes, the price per dish and the balance between them.",
            alt: "Screenshot of the weekly overview: terracotta hero with the wordmark, the four dishes and the basket total of 198.35 kr.",
          },
          ugestart: {
            caption: "Week start. Four steps: the week, stores and flyers, the flyers read, the suggestions.",
            alt: "Screenshot of week start, step 1 of 4: week 46 with Mon, Tue, Thu and Fri selected, and the household of two adults plus Sommer.",
          },
          opskrifter: {
            caption: "Recipes. 48 dishes with search, categories and offer badges.",
            alt: "Screenshot of the recipe bank: search field, category chips and dishes with price and offer badge.",
          },
          opskrift: {
            caption: "Recipe. Ingredients with a status per item, portions that scale, and the price per portion.",
            alt: "Screenshot of the potato and leek soup recipe: the ingredient list with ON THE LIST, MISSING and ALREADY AT HOME, the portion picker at 3 and the price card showing 24.30 kr. and the Start cooking button.",
          },
          kogetilstand: {
            caption: "Cooking mode. One step at a time, a timeline along the bottom and a way back to the step.",
            alt: "Screenshot of cooking mode: step 1 of 4, \"Gør grøntsagerne klar\", the instruction about potatoes and leeks, and the four-step band along the bottom.",
          },
          inspiration: {
            caption: "Inspiration. The week's question, a surprise-me dish and category bands over the same 48 dishes.",
            alt: "Screenshot of inspiration: a dark hero with the question of what we feel like tonight, category bands and soup cards with prices.",
          },
          indkoeb: {
            caption: "Shopping and receipt. The basket split into departments, and a receipt that has to add up to the øre.",
            alt: "Screenshot of shopping: 9 of 14 items in the basket for 176.45 kr., departments with ticked items and a receipt that has not been scanned yet.",
          },
          setup: {
            caption: "Quick setup. Household, stores and the direction the food should take, in three steps.",
            alt: "Screenshot of setup: three columns with household and child filter, stores in 8600 Silkeborg and a choice of engine.",
          },
          copilot: {
            caption: "Copilot. The conversation next to the live week, with the week's dishes and suggested questions.",
            alt: "Screenshot of copilot: the week's four dishes on the left, an opening line from Copilot and suggestions such as making Friday cheaper.",
          },
        },
      },
      problemTitle: "The problem",
      problem:
        "The store flyers arrive every week, and the meal plan gets made in your head or on a scrap of paper. Then comes a shopping list that does not match the week's offers, and a receipt where nobody can tell afterwards what was food and what was everything else. I wanted one place where the week, the basket and the receipt hang together, for one household.",
      designTitle: "The design",
      designIntro:
        "Nine screens on one shared set of tokens, with my own weeks, stores and receipts as the data. The prototype is the visual source of truth, and every design change goes through OpenDesign, not through an editor.",
      design: [
        {
          title: "An editorial direction",
          body: "Warm terracotta, parchment and espresso ink. The type carries the surface, and the structure comes from 1px rules and air instead of boxes and frames.",
        },
        {
          title: "Tokens at the bottom",
          body: "Colours, type and spacing live in one token layer that both the prototype and the Next app read. No hex codes in the components.",
        },
        {
          title: "Real data",
          body: "The week, the stores, the prices and the receipts are my own. The prototype shows real amounts, not placeholders.",
        },
      ],
      codeTitle: "The code phase",
      codeIntro:
        "The code is a 1:1 port of the prototype, screen by screen, with type safety and a green build as the gate on every pull request.",
      code: [
        {
          title: "Scaffold and CI",
          body: "Next.js 16 with the App Router, TypeScript strict and the token layer ported to global CSS layers. CI runs tsc and build on every PR, and that is merged.",
        },
        {
          title: "Inspiration and the copilot are still missing",
          body: "The data layer with server-side SQLite, import, setup and your own recipes is merged. Still to come are inspiration and the copilot as a design principle and explicit choice — the copilot is not built yet.",
        },
        {
          title: "No test suite yet",
          body: "E2E waits until the flows are stable. Until then the gate is type safety and a green build, not a test file that does not exist.",
        },
      ],
      nextTitle: "What is still missing",
      next: "Inspiration and the copilot, E2E on the flows that are stable, and the first week where the basket and the receipt add up to the øre in the code, not just in the design.",
      stackTitle: "Tools",
      stack: ["Next.js 16", "TypeScript", "OpenDesign", "CSS tokens", "GitHub Actions"],
      repoLabel: "The code on GitHub",
      repoHref: "https://github.com/benneknudsen/gaffel",
    },
    projects: {
      sectionTitle: "Projects",
      tapAgain: "Tap again to visit",
      stride: {
        title: "Stride",
        desc: "Stride connects to Strava and builds its recommendations from a deterministic rules engine: same data in, same advice out, and no model ever sees your runs. Recommendations arrive as typed blocks that render real React components — charts, cards and insights straight into the dashboard.",
        facts: ["Next.js 16", "TypeScript", "Drizzle ORM", "Neon Postgres", "Strava"],
        marquee:
          "Rules engine · Typed blocks · Strava sync · Recharts · Drizzle ORM",
        peekLabel: "Stride — rule-based running coach",
        status: "live",
      },
      theatreOfScreams: {
        title: "Theatre of Screams",
        desc: "An editorial data dashboard that treats Manchester United's 2026/27 season as a forensic crisis investigation: live Premier League data from PulseLive, 10,000 Poisson simulations and SVG charts built without a charting library. The site refreshes itself after every matchday via QStash.",
        facts: ["Next.js 16", "TypeScript", "PulseLive", "SVG", "QStash"],
        marquee:
          "Crisis archive · Live PL data · Poisson sims · SVG charts · QStash refresh",
        peekLabel: "Theatre of Screams — United's crisis archive",
        status: "live",
      },
      gaffel: {
        title: "Gaffel",
        desc: "Danish meal-planning, offer and shopping app for one household: four evenings, one basket and a receipt that has to add up to the øre. The design is finished and delivered as nine screens in OpenDesign. The data layer is in place, while inspiration and the copilot are still missing — the copilot as a design principle and explicit choice, not a built feature. Nothing is in production yet.",
        facts: ["Next.js 16", "TypeScript", "OpenDesign", "CSS tokens"],
        marquee:
          "Meal plan · Store flyers · Shopping list · Receipt reconciliation · OpenDesign",
        peekLabel: "Gaffel — meal planning for one household",
        status: "code phase",
      },
      portfolio: {
        title: "Portfolio",
        desc: "I built this site with AI as my coding partner. A coding model writes the code, Hermes orchestrates, Vercel deploys. You're already looking at the result. The case describes the pipeline behind it.",
        facts: ["Next.js 16", "TypeScript", "Tailwind CSS", "Vercel", "AI agents"],
        marquee:
          "AI-driven · Design handoff · OpenCode · Hermes Agent · Vercel",
        peekLabel: "Portfolio — built by agents",
        status: "live",
      },
      flagvagten: {
        title: "Flagvagten",
        desc: "Danish flag app for iOS that remembers to raise and lower the Dannebrog at sunrise and sunset for your location. It knows the flag days, half-mast and the Greenlandic and Faroese flags — with live status via a widget and Live Activity on iPhone.",
        facts: ["React Native", "Expo SDK 57", "TypeScript", "NativeWind", "EAS"],
        marquee:
          "Dannebrog · Sunrise/sunset · Flag days · Half-mast · Live Activity · Expo · Skia",
        peekLabel: "Flagvagten — Danish flag app",
        status: "on hold",
      },
      futSquadLab: {
        title: "Fut Squad Lab",
        desc: "A tool I built for myself to save time when I played FIFA. It was meant to solve Squad Building Challenges from the club I already had — one challenge at a time, without submitting anything on its own. It was never finished and is no longer maintained, after I stopped playing EA SPORTS FC Ultimate Team. The code stays open under MIT.",
        facts: ["JavaScript", "Chrome Extension", "MIT", "Vitest"],
        marquee:
          "SBC solver · Your own club · No backend · Runs offline · MIT",
        peekLabel: "Fut Squad Lab — SBC solver for FIFA (archived)",
        status: "archived",
      },
      stravaDigest: {
        title: "strava-digest",
        desc: "A small CLI tool I built for myself: it turns a 22 MB Strava GPS export into one compact training report — splits, heart-rate drift, zones and trends — that an agent can read in about 14,000 tokens. That is 454× smaller on my own 196-run export.",
        facts: ["TypeScript", "Node 22", "CLI", "No backend"],
        marquee:
          "Strava export · Compact digest · Splits · HR drift · Zones · CLI",
        peekLabel: "strava-digest — compact training digest",
        status: "v1.0.3",
      },
    },
    method: {
      kicker: "02 — How I work",
      lead: {
        before: "The approach behind the work here is structured AI-assisted development, and ",
        linkHref: "/en/case/pipeline",
        linkText: "the pipeline case",
        after:
          " describes the tools, measurements and credit behind it. An orchestrator drives from issue to deploy, a coding model writes the code, and an independent reviewer on a different model reads the diff; merge is the owner's decision. I run two profiles, one for development and one for personal use, so context and routines do not bleed, and I built this portfolio with the method.",
      },
      steps: [
        {
          label: "#1 Remember",
          title: "Context that holds together",
          paragraph:
            "The work remembers across sessions: projects, preferences and past solutions sit together per profile, so context does not bleed, and I never start from scratch.",
          pills: ["context per profile", "projects and preferences", "past solutions"],
        },
        {
          label: "#2 Plan",
          title: "Specification before code",
          paragraph:
            "Every piece of work starts as an issue with specification and acceptance criteria before code. The requirements and the gate are written down before anyone writes code, and the result can afterwards be held up against what the issue demanded — instead of trying it and seeing whether it feels right.",
          pills: ["GitHub issues", "specification and acceptance criteria", "gate before code"],
        },
        {
          label: "#3 Delegate",
          title: "Parallel modules, serial merge",
          paragraph:
            "I never let the orchestrator write code itself. It reads the issue and delegates to a coding model. Independent modules run in parallel in isolated git worktrees, one task per branch, and merge happens serially through the gate — so the main checkout stays untouched while the work stands.",
          pills: ["coding model", "parallel execution", "serial merge"],
        },
        {
          label: "#4 Verify",
          title: "Gate and independent review",
          paragraph:
            "After every task the deterministic quality gate runs: build, lint, typecheck and tests, where the project has them. On top of that, an independent review of the diff before merge (APPROVE/REJECT) runs: the reviewer is a different model than the one that wrote the code, sees only the diff and cannot inherit the author's reasoning. Only changes that pass the whole chain get committed — and merge is the owner's decision. No exceptions.",
          pills: ["build", "lint", "typecheck", "tests"],
        },
        {
          label: "#5 Ship",
          title: "From issue to production",
          paragraph:
            "From issue to production without manual steps: read, specification, delegation, gate, review and commit run as one flow, and the merge deliberately waits for the gate and the independent review. Once merged, Vercel deploys automatically. I check the result against what the server actually serves — not on a green build. My role is to decide and approve.",
          pills: ["GitHub issues", "conventional commits", "auto-deploy"],
        },
      ],
      selfNote: {
        label: "What stays mine",
        body: "I choose the trade-offs, read every diff and decide whether it is good enough. The coding model proposes, I reject. The most important rule is one I set myself: the model that writes the code must never judge it. A different model reads the diff read-only and answers APPROVE or REJECT, and on a reject the objections go back verbatim to whoever wrote the code. The rule exists because the author of a mistake is the worst person to spot it — and because a green build is not the same as correct code. That is a decision about trust, not about technique.",
      },
      stats: [
        { value: "Flow", label: "from issue to deploy" },
        { value: "Code", label: "written by a coding model" },
        { value: "Review", label: "a different model reads the diff" },
        { value: "Gate", label: "build, lint, typecheck and tests" },
      ],
    },
    experience: {
      kicker: "03 — Experience",
      rows: [
        {
          period: "Jan 2022 — Oct 2026",
          role: "Frontend developer",
          company: "Dayli (formerly Minetilbud & AVIOU)",
          note: "Started at AVIOU, which was acquired by Minetilbud and later consolidated under the Dayli brand. Built and maintained the publisher platform and digital catalogues in React, TypeScript and Storybook — reusable components, templates and the customer dialogue on technical adjustments. The employment ended on 31 October 2026, when Dayli closed its Silkeborg office.",
        },
        { period: "Aug — Oct 2021", role: "Frontend developer, intern", company: "Web2Media" },
        { period: "2022", role: "B.Sc. in web development", company: "Business Academy Aarhus" },
        { period: "2020", role: "Multimedia designer", company: "Business Academy Aarhus" },
      ],
    },
    about: {
      kicker: "04 — About",
      lead: [
        "When I'm not building digital solutions, I play games that make life harder than it needs to be — Dark Souls, Elden Ring, Sekiro and, most recently, Silksong are all done. Otherwise I follow football and still watch Manchester United, these days mostly out of stubbornness. I track my films on ",
        { label: "Letterboxd", href: "https://letterboxd.com/benneknudsen/" },
        " and my games on ",
        { label: "Backloggd", href: "https://backloggd.com/u/benneknudsen/" },
        ".",
      ],
      badges: [],
    },
    footer: {
      kicker: "05 — Contact",
      email: "benjaschou12@icloud.com",
      copied: "Copied ✓",
      copyAria: "Copy email address",
      copyright: "© 2026 Benjamin Schou Knudsen",
      linkedin: "LinkedIn",
      linkedinUrl:
        "https://www.linkedin.com/in/benjamin-schou-knudsen-b8b685178/",
      github: "GitHub",
      githubUrl: "https://github.com/benneknudsen",
      availability:
        "Open to frontend roles in React and TypeScript in Silkeborg, Aarhus and surroundings.",
    },
  },
} as const;

/** Shape of one locale's copy — the type of what server passes to the client. */
export type Copy = (typeof copy)[Lang];

/** A single token of a word-reveal heading. `em` words render serif italic
 *  (with the animated underline on the hero, A8); a `br` token forces a line
 *  break; `tail` appends punctuation that rides inside the same word mask
 *  (e.g. a period after an `em` word) so it rises with the word. */
export type HeroToken =
  | { w: string; em?: boolean; tail?: string }
  | { br: true };

/**
 * Hero `h1`, tokenised per language for the word-reveal (A2). Split out of
 * `copy` so the mixed-shape tuple stays a clean `HeroToken[]` (an `as const`
 * heading would infer two divergent tuple types and break iteration).
 */
export const heroH1: Record<Lang, HeroToken[]> = {
  da: [
    { w: "Kode" }, { w: "med" }, { w: "sans", em: true }, { br: true },
    { w: "for" }, { w: "det" }, { w: "visuelle." },
  ],
  en: [
    { w: "Code" }, { w: "with" }, { w: "an" }, { w: "eye", em: true }, { br: true },
    { w: "for" }, { w: "the" }, { w: "visual." },
  ],
};

/**
 * Method `h2`, tokenised per language for the word-reveal (A2). Mirrors
 * {@link heroH1}: the `em` word renders serif italic accent, `tail` carries the
 * trailing period so it rises inside the same mask, `br` forces the line break.
 */
export const methodH2: Record<Lang, HeroToken[]> = {
  da: [
    { w: "Jeg" }, { w: "styrer." }, { br: true },
    { w: "Agenterne" }, { w: "leverer", em: true, tail: "." },
  ],
  en: [
    { w: "I" }, { w: "direct." }, { br: true },
    { w: "The" }, { w: "agents" }, { w: "deliver", em: true, tail: "." },
  ],
};

/**
 * Experience `h2`, tokenised per language for the word-reveal (A2). Same shape
 * as {@link methodH2}: the `em` word renders serif italic accent and `tail`
 * carries the trailing period inside the same word mask.
 */
export const experienceH2: Record<Lang, HeroToken[]> = {
  da: [
    { w: "Hvor" }, { w: "jeg" }, { w: "har" }, { w: "arbejdet", em: true, tail: "." },
  ],
  en: [
    { w: "Where" }, { w: "I've" }, { w: "worked", em: true, tail: "." },
  ],
};

/**
 * About `h2`, tokenised per language for the word-reveal (A2). Same shape as
 * {@link experienceH2}: the `em` word renders serif italic accent and `tail`
 * carries the trailing period inside the same word mask. Source copy is
 * `"Når jeg ikke <em>koder</em>."` / `"When I'm not <em>coding</em>."`.
 */
export const aboutH2: Record<Lang, HeroToken[]> = {
  da: [
    { w: "Når" }, { w: "jeg" }, { w: "ikke" }, { w: "koder", em: true, tail: "." },
  ],
  en: [
    { w: "When" }, { w: "I'm" }, { w: "not" }, { w: "coding", em: true, tail: "." },
  ],
};

/**
 * Footer `h2`, tokenised per language for the word-reveal (A2). Same shape as
 * {@link experienceH2}: the `em` word renders serif italic accent and `tail`
 * carries the trailing period inside the same word mask. Source copy is
 * `"Lad os <em>snakke</em>."` / `"Let's <em>talk</em>."`.
 */
export const footerH2: Record<Lang, HeroToken[]> = {
  da: [
    { w: "Lad" }, { w: "os" }, { w: "snakke", em: true, tail: "." },
  ],
  en: [
    { w: "Let's" }, { w: "talk", em: true, tail: "." },
  ],
};
