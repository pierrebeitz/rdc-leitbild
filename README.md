# rdc-leitbild

Interaktives Leitbild für den Rettungsdienst Cuxland: Werte als Bubbles um die Vision. Klick holt einen Wert in die Mitte und zeigt seinen Text.

Demo: https://pierrebeitz.github.io/rdc-leitbild/

## Einbinden

```html
<script type="module" src="https://pierrebeitz.github.io/rdc-leitbild/rdc-leitbild.js"></script>
<rdc-leitbild></rdc-leitbild>
```

WordPress/WPBakery: beide Zeilen in einen „Raw HTML“-Block.

**Selbst hosten (empfohlen für live, Datenschutz):** `rdc-leitbild.js` und `img/` zusammen auf den eigenen Server legen, `src` anpassen. Bilder werden relativ zum Script geladen. Liegt das Script auf anderer Domain als die Seite, muss der Server CORS erlauben.

## Anpassen

- Schrift: übernimmt die der Website. Andere: `rdc-leitbild { --rdc-font: "Depot New", sans-serif; }` (Webfont muss die Seite laden; Depot New braucht Webfont-Lizenz, nicht in dieses öffentliche Repo legen).
- Texte und Bilder: oben in `rdc-leitbild.js`. Eigene `<article>` im Element ersetzen den eingebauten Inhalt.
- `data-label`: kurzer Bubble-Titel. `data-tint="yellow"`: gelber statt blauer Verlauf. `&shy;`: Trennstelle.

## Entwickeln

```sh
python3 -m http.server 5199   # http://localhost:5199
```

Kein Build-Schritt.
