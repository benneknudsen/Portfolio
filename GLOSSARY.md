# GLOSSARY

Ordforrådet gælder al prosa der beskriver metoden: copy og cases i dette repo, og det CV- og ansøgningsmateriale der får en genereret kopi af denne fil. Dansk og engelsk er samme term med to stavemåder: ændrer du den ene, ændrer du den anden i samme commit. Ingen statuspåstande, datoer eller projektfakta hører her — de hører på case-siderne.

## Arbejdsmetoden

| Term (DA) | Term (EN) | Brug ikke |
| --- | --- | --- |
| struktureret AI-assisteret udvikling | structured AI-assisted development | "AI-drevet udvikling", "agent-baseret udviklingsflow", "AI-magi" |
| specifikation og acceptkriterier før kode | specification and acceptance criteria before code | "prompt", "brief" i prosa |
| isolerede git-worktrees, én opgave pr. gren | isolated git worktrees, one task per branch | "én opgave ad gangen" (modsiger metoden), "parallel udvikling" alene |
| deterministisk kvalitetsgate: build, lint, typecheck, tests | deterministic quality gate: build, lint, typecheck, tests | "CI" alene, "grønt build" som kvalitetsbevis |
| uafhængigt review af diffen før merge (APPROVE/REJECT) | independent review of the diff before merge (APPROVE/REJECT) | "kode-review" som synonym for menneskelig peer review |
| AI som kontrolleret værktøj, ikke vibe coding | AI as a controlled tool, not vibe coding | — |

**Term 5 — betingelse.** Fire-øjne-princippet er kernen: diffen læses af en anden end den der skrev den. Enhver sætning der bruger termen skal i samme åndedrag sige at revieweren er en **anden model**, og at **merge er ejerens beslutning**. Ellers læses termen som menneskelig peer review, og så er den en større overdrivelse end den vi fjernede.

**Term 6 — brug.** Termen er tilladt og ønsket i prosa og i samtale, men aldrig som åbning på en CV-summary: "ikke vibe coding" læses dér som en stikpille mod en anden udvikler og som en negativ definition. Den hører hvor kontrasten er pointen.

## Regler

1. **Produktnavne** (Hermes Agent, OpenCode, Codex, Claude Code, MCP, modelfamilier) må stå i teknologilister, chips og stack-blokke — og på `/case/pipeline` under "Værktøjer". Ikke i prosa i `#02`, hero eller profiltekst.
2. **Roller i prosa:** orkestrator, kodende model, uafhængig reviewer, gate.
3. **Tal og status bærer anker** — `repo@<sha>, <dato>` — eller står ikke. En tælling uden anker rådner ved næste merge.
4. **DA og EN er samme term.** Begge locales rettes i samme commit, ellers opstår der to oversættelser.
5. **Credit:** værktøjet er Nous Researchs open source-agent; ejeren har sat det op og tunet det, ikke bygget det. Den sætning hører på `/case/pipeline`.
