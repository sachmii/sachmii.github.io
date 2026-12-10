# Persönliche Website: Sehmuel Wagner

Statische Portfolio-Seite mit [Astro](https://astro.build). Sie ist auf GitHub Pages gehostet und
enthält keine Cookies und kein Tracking. Auf der Seite steht alles auf Englisch, diese Anleitung ist auf
Deutsch.

**Design:** Editorial-Layout („Field Notes“) mit einem Trajektorien-Hero. Die Hero-Szene ist eine
Spielzeugversion deines IDP-Befunds: Ein „Modell“ plant ständig neu (gestrichelt), hat eine
Lieblingsseite und lenkt nie zur Mitte zurück. Das Auto (durchgezogen) driftet deshalb aus der Spur, und
die Seite misst die *time in lane*.

---

## 1. Lokal starten

Voraussetzung ist Node.js 22.23 oder neuer (`node -v`).

```bash
npm install        # einmalig: lädt Astro und die Schriften nach node_modules/
npm run dev        # Entwicklungsserver auf http://localhost:4321
```

Im Dev-Modus aktualisiert sich die Seite bei jedem Speichern. **Gelbe TODO-Kästen** erscheinen nur
lokal und listen offene Punkte, zum Beispiel was noch freigegeben werden muss. Auf der Live-Seite werden
sie nie angezeigt.

```bash
npm run build      # erzeugt die fertige Seite in dist/ (so wie sie live geht)
npm run preview    # zeigt dist/ lokal an, also exakt die Live-Version ohne TODOs
```

`npm run build` bricht mit einer klaren Meldung ab, wenn eine Inhaltsdatei ein falsches Feld hat (zum
Beispiel ein fehlendes `title` oder ein kaputtes Datum). Das ist Absicht.

## 2. Was macht welche Datei?

```
astro.config.mjs          Grundkonfiguration (Domain, statischer Build)
src/site.config.ts        DEINE DATEN: Name, E-Mail, Links, CV, Foto
src/content.config.ts     Welche Felder jede Inhaltsdatei haben muss (Schema)

src/content/projects/*.md Projekte als Case Studies (eine Datei = eine Projektseite)
src/content/news/*.md     Kurze News, eine Datei pro Eintrag
src/content/publications/ Publikationen (Abschnitt bleibt versteckt, solange alle draft: true sind)
src/content/now/now.md    „Now“-Block oben auf der Startseite
src/data/timeline.yaml    Experience, Education, Teaching

src/pages/index.astro     Startseite: Reihenfolge der Abschnitte, About-Text, Research Interests
src/pages/projects/[...slug].astro   Vorlage für jede Projektseite
src/pages/privacy.astro, imprint.astro, 404.astro

src/layouts/Base.astro    Rahmen jeder Seite: <head>, Header, Footer, Schriften
src/components/           Wiederverwendbare Bausteine
  Hero.astro              Erster Bildschirm (Name, Frage, Links)
  TrajectoryScene.astro   Die Fahrbahn-Szene (statisches SVG + Animation)
  ProjectCard.astro       Projektkarte auf der Startseite
  EmailLink.astro         E-Mail-Link, der erst im Browser zusammengesetzt wird (Spam-Schutz)
  Todo.astro              Die gelben Dev-Hinweise
src/scripts/road.ts       Geometrie der Straße (wird beim Build UND im Browser benutzt)
src/scripts/content.ts    Sortieren, Filtern (Drafts, Zukunftsdaten), Datumsformat
src/styles/global.css     Farben, Schriften, Abstände: alle Design-Tokens oben in :root

public/                   Wird 1:1 kopiert: favicon.svg, robots.txt, später cv.pdf
.github/workflows/deploy.yml   Baut und veröffentlicht automatisch bei jedem Push
```

### So funktioniert eine `.astro`-Datei

Oben zwischen den `---` steht JavaScript/TypeScript, das **nur beim Build** läuft, zum Beispiel Inhalte
laden. Darunter steht HTML mit `{ausdrücken}`. `<style>` gilt nur für diese Komponente. `<script>` läuft
im Browser. Die Seite liefert deshalb fast kein JavaScript aus: nur den Theme-Schalter, den E-Mail-Link
und die Hero-Animation.

### Die Hero-Szene

Das Bild wird beim Build als fertiges SVG ins HTML geschrieben. Es ist sofort sichtbar und funktioniert
auch ohne JavaScript. Das Skript animiert es danach, aber nur wenn:

- der Besucher **kein** `prefers-reduced-motion` eingestellt hat,
- die Szene im sichtbaren Bereich ist und der Tab aktiv ist.

Die Parameter zum Spielen stehen in `TrajectoryScene.astro`: `speed`, die Bias-Werte in `reset()`, und
`replan()` mit Neuplanung alle 0,6 s. Die Form der Straße steht in `road.ts` (Kontrollpunkte `P`).

## 3. Inhalte pflegen

**Neue News:** Datei `src/content/news/2027-01-main-matrix.md` anlegen:

```md
---
date: 2027-01-20
---
Finished the main comparison of four driving VLAs. [Read more](/projects/driving-vla-evaluation/)
```

Einträge mit einem Datum in der Zukunft erscheinen erst an diesem Tag. Die GitHub Action baut die Seite
dafür jeden Morgen neu.

**Neues Projekt:** Eine vorhandene Datei in `src/content/projects/` kopieren und die Felder anpassen.
`kind: research` ergibt eine große Karte mit Bildfläche, `kind: engineering` eine kompakte. `order`
bestimmt die Reihenfolge, `draft: true` versteckt das Projekt live.

**Bilder und Videos in Projekten:**
- Cover-Bild: Lege es unter `src/assets/` ab und setze im Frontmatter `cover: ../../assets/carla.jpg`
  und `coverAlt: "…"`. Astro erzeugt automatisch passende Größen.
- GIFs und Videos: Lege sie unter `public/media/` ab und schreibe direkt ins Markdown:
  ```html
  <figure>
    <video src="/media/run.mp4" autoplay muted loop playsinline></video>
    <figcaption>SimLingo on S1, closed loop in CARLA.</figcaption>
  </figure>
  ```
  Nimm lieber MP4 statt GIF, weil die Datei etwa 10-mal kleiner ist. Zum Umwandeln:
  `ffmpeg -i in.gif -movflags faststart -pix_fmt yuv420p -vf "scale=1280:-2" out.mp4`

**Erste Publikation:** In `src/content/publications/example.md` die Felder ausfüllen und `draft: false`
setzen. Der Abschnitt „Publications“ erscheint dann automatisch.

**Experience:** in `src/data/timeline.yaml`. Läuft ein Eintrag noch, lässt du `end` weg. Für den
erwarteten Abschluss setzt du `expected: true`. Einträge, die in der Zukunft beginnen, bekommen
automatisch das Label „upcoming“.

**CV:** Lege eine Web-Version **ohne Telefonnummer und Adresse** als `public/cv.pdf` ab. Der Link
erscheint dann von selbst im Hero.

## 4. Veröffentlichen (GitHub Pages)

1. Auf GitHub ein **öffentliches** Repo mit dem Namen `sachmii.github.io` anlegen (exakt so, sonst
   liegt die Seite unter einem Unterpfad).
2. Domain (`astro.config.mjs`) und GitHub-Link (`src/site.config.ts`) sind schon eingetragen.
3. Im Ordner `website/`:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin git@github.com:sachmii/sachmii.github.io.git
   git push -u origin main
   ```
4. Auf GitHub unter **Settings → Pages → Build and deployment → Source** die Option
   **GitHub Actions** wählen.
5. Im Tab **Actions** läuft der Workflow „Deploy to GitHub Pages“. Nach etwa einer Minute ist die Seite
   unter `https://sachmii.github.io` erreichbar.

Ab dann gilt: Änderung lokal mit `npm run dev` prüfen, committen und pushen. Die Seite ist danach
automatisch live.

## 5. Checkliste vor dem Livegang

**Freigaben** (die gelben TODOs zeigen, wo genau)
- [ ] IDP: Betreuer bestätigt den Projekttext, die Zahl „160 valid drives“, die News vom 24.11. und
      später jedes Ergebnis, Bild, Video und den Code-Link.
- [ ] BMW: Formulierungen zu FastLane (Abteilungsnamen, Robotik-Beschreibung) und Mountain View
      bestätigen lassen. Keine Partner, keine internen Projekte, keine Bilder.
- [ ] Englischen Namen des Lehrstuhls prüfen und entscheiden, ob der Betreuer namentlich genannt wird.

**Inhalte und Konsistenz**
- [ ] Alle TODO-Kästen lokal abarbeiten (`npm run dev`, Seite einmal komplett durchscrollen).
- [ ] CV und LinkedIn angleichen: IDP-Rolle („Sole developer“ entfernen), Projektname DocApply,
      Englisch-Niveau, Zeiträume.
- [ ] About-Text in die eigene Stimme bringen.
- [ ] `public/cv.pdf` ohne Telefonnummer und Adresse.
- [ ] Prüfen, ob die TUM-Adresse nach dem Abschluss weiter funktioniert. Sonst rechtzeitig auf eine
      dauerhafte Adresse umstellen (nur `site.config.ts`).

**Recht (Deutschland). Das ist keine Rechtsberatung.**
- [ ] Impressum: Ob eine rein persönliche Bewerbungsseite eines unter § 5 DDG fällt, ist eine Grauzone.
      Wer auf Nummer sicher gehen will, braucht eine ladungsfähige Anschrift. Das kann eine
      c/o-Adresse oder ein Impressum-Service sein, ein Postfach reicht nicht. Entscheiden und
      `imprint.astro` anpassen.
- [ ] Datenschutzerklärung (`privacy.astro`) prüfen lassen oder mit einem Generator abgleichen. Die
      Seite lädt keine externen Ressourcen (Schriften liegen lokal, keine Google Fonts), es gibt kein
      Tracking und keine Embeds. Wenn du später YouTube-Videos oder Analytics einbaust, muss die
      Erklärung angepasst werden.

**Barrierefreiheit und Performance**
- [ ] Mit der Tastatur bedienen: Tab durch die Seite, der Fokus muss sichtbar sein, „Skip to content“
      erscheint als Erstes.
- [ ] macOS: Systemeinstellungen → Bedienungshilfen → Anzeige → „Bewegung reduzieren“. Die Hero-Szene
      muss dann still stehen.
- [ ] Lighthouse in Chrome (DevTools → Lighthouse) gegen `npm run preview` oder die Live-Seite laufen
      lassen. Ziel: überall 95 oder mehr.
- [ ] Jedes Bild hat einen `coverAlt`- oder `alt`-Text. Videos laufen stumm und haben eine Bildunterschrift.
- [ ] Am Handy öffnen. Den Link einmal auf LinkedIn posten (privat) und die Vorschau prüfen.
