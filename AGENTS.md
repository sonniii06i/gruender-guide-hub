# Hinweise für KI-Agenten

Gilt für jeden Agenten, der in diesem Repo arbeitet (Claude Code, Antigravity/Gemini, Codex, Lovable).

GründerX ist eine Vite-App (React, TypeScript, Tailwind) mit Supabase als Backend. Ein Push auf `main` wird über Vercel ausgeliefert.

## Regeln

- **Produktname:** In sichtbaren Texten heißt das Produkt „Dashboard“, nie „Cockpit“. Die Pfade `/cockpit/…` bleiben.
- **Icons:** nur über `@/components/icons/gx` importieren (Phosphor, zweifarbig). Kein `lucide-react`. Ein neues Icon kommt in `scripts/icons/zuordnung.mjs`, danach `node scripts/icons/erzeugen.mjs`.
- **Felix:** Die Vorlagen in `public/mascots/` nicht verändern. Seine Sätze stehen in `src/lib/mascotMood.ts`.
- **Öffentliche Seiten:** nach einer Änderung `npm run lastmod`. `public/sitemap.xml` aus einem lokalen Build nicht committen.
- **Datenbank:** Migrationen und Edge-Function-Deploys nur nach Freigabe des Betreibers. Kein `supabase db push`.
- **Git:** vor jedem Push `git pull --rebase`, nie `--force`. Lovable und andere Sitzungen schreiben in dasselbe Repo.
- **Inhalte:** Preise brutto. Keine erfundenen Bewertungen, Kundenzahlen oder Streichpreise.

## Wo was liegt

| Thema | Datei |
| --- | --- |
| Mockup-Videos der Oberfläche (Clips mit Felix für Shorts) | `docs/mockup-videos.md` |
| Icon-Zuordnung und Generator | `scripts/icons/` |
| Produktbilder mit gestellter Sitzung | `scripts/produktbilder/screens.mjs` |
| Routen des Redesigns | `REDESIGN-ROUTEN.md` |
| Sitemap, Prerender, lastmod | `scripts/generate-sitemap.ts`, `scripts/prerender.mjs`, `scripts/lastmod-aktualisieren.ts` |
