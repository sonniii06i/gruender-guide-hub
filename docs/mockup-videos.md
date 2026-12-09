# Mockup-Videos der Oberfläche

Kurze Clips der GründerX-Oberfläche mit Felix, gebaut für Shorts (obere Hälfte eines Split-Screens oder durchsichtig zum Drüberlegen). Die Videos liegen nicht in diesem Repo, sondern lokal beim Betreiber.

## Wo

| Was | Pfad |
| --- | --- |
| Katalog zum Lesen (alle Clips mit Beschreibung, Dauer, Regeln) | `~/video-produktion/shorts_screens/KATALOG.md` |
| Liste für Programme und KIs (`marke = gruenderx`) | `~/video-produktion/shorts_screens/mockups.json` |
| Ansicht im Browser | `~/video-produktion/shorts_screens/mockups.html` |
| Clips | `~/video-produktion/shorts_screens/gruenderx/mockup/` (mp4) und `…/mockup/frei/` (WebM, durchsichtig) |
| Quelle (Remotion) | `~/video-produktion/remotion/src/mockup/GxFelix.tsx` |
| Bildschirm-Aufnahmen mit Eingaben (14 Abläufe, Desktop und Handy: tippen, klicken, Ergebnis) | `~/video-produktion/shorts_screens/gruenderx/video/sinn-*__desktop.mp4` und `…__mobil.mp4`; Liste im Katalog unter „Rohmaterial → Mit Eingaben“ |
| Aufnahme-Skript dazu | `~/video-produktion/shorts_screens/werkzeug/gx_sinn.mjs` (lokale App auf Port 8097, gestellte Sitzung „Mara Beispiel“) |

Wer einen Clip sucht, liest `mockups.json` und nimmt zuerst Einträge mit `wahl = erste`.

## Was aus diesem Repo in die Clips fließt

| Im Clip | Quelle hier |
| --- | --- |
| Felix (Posen) | `public/mascots/felix-*@2x.webp`, unverändert kopiert |
| Sätze von Felix | `src/lib/mascotMood.ts` |
| Icons | `@phosphor-icons/react`, zweifarbig, dieselbe Zuordnung wie `scripts/icons/zuordnung.mjs` |
| Schrift | `public/fonts/geist-*.woff2` |
| Suchtreffer, Kurs-Liste, Werkzeuge, Anbieter-Vergleich | die echte App mit gestellter Sitzung „Mara Beispiel“ (`scripts/produktbilder/screens.mjs`) |

Ändert sich hier ein Icon, eine Felix-Pose, ein Felix-Satz oder das Layout einer gezeigten Karte, stimmen die Clips nicht mehr mit der App überein. Dann neu rendern; die Anleitung steht am Ende des Katalogs.

## Regeln für die Clips

- Nur Texte und Zahlen, die so in der App stehen. Die Sterne im Anbieter-Vergleich sind GründerX-eigene Werte, keine Kundenbewertungen.
- Felix steht groß als Oberkörper im Bild, nie als kleine Ganzkörper-Figur. Die Sprechblase ist nie leer.
- Das Produkt heißt „Dashboard“.
- Alles ist Entwurfsmaterial. Veröffentlicht wird nur, was der Betreiber freigibt.
