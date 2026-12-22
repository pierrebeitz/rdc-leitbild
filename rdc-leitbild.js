// <rdc-leitbild>: bubbles around a center, click one to swap it in and show its text.
// Self-contained: content below, images load relative to this file.
// Child <article>s, if present, replace the built-in content. First one starts in the center.
const asset = (path) => new URL(path, import.meta.url).href;

const content = `
  <article data-label="Vision">
    <img src="${asset("img/vision.svg")}" alt="">
    <h3>Unsere Vision</h3>
    <p>Wir wollen einen Rettungsdienst gestalten, auf den sich alle Menschen im Landkreis jederzeit verlassen können. Durch Professionalität, Innovation und verantwortungsvolles Handeln entwickeln wir unsere Arbeit kontinuierlich weiter, um auch den Herausforderungen der Zukunft gerecht zu werden. Unser Ziel ist eine starke Gemeinschaft, in der sich alle Menschen sicher und gut versorgt fühlen.</p>
  </article>
  <article>
    <img src="${asset("img/regionalitaet.jpg")}" alt="Zwei Notfallsanitäter gehen mit Rucksäcken auf dem Deich">
    <h3>Regio&shy;nalität</h3>
    <p><em>Verwurzelt im Cuxland, verantwortlich für unsere Region</em></p>
    <p>Unsere Heimat ist der Landkreis Cuxhaven. Als Rettungsdienst sind wir fest in unserer Region verwurzelt und Teil der öffentlichen Daseinsvorsorge. Wir handeln gemeinsam, respektvoll und zukunftsorientiert, in Verantwortung für die Menschen, unsere Gesellschaft und unsere Heimat.</p>
  </article>
  <article data-tint="yellow">
    <img src="${asset("img/gemeinschaft.jpg")}" alt="Vier Kolleginnen und Kollegen im Gespräch vor einem Rettungswagen">
    <h3>Gemein&shy;schaft</h3>
    <p><em>Respekt für jeden Menschen, Vielfalt als Stärke</em></p>
    <p>Bei uns steht der Mensch im Mittelpunkt. Wir begegnen jedem Menschen mit dem gleichen Respekt, unabhängig von Herkunft, Religion, Alter, Geschlecht oder sozialem Hintergrund. Auch in unserem Team sehen wir Vielfalt als Stärke. Diskriminierung, Ausgrenzung oder Machtmissbrauch haben bei uns keinen Platz. Wertschätzung, Respekt und Vertrauen sind die Grundlage unserer Zusammenarbeit.</p>
  </article>
  <article>
    <img src="${asset("img/professionalitaet.jpg")}" alt="Einsatzkräfte eilen in der Fahrzeughalle zum Rettungswagen">
    <h3>Professio&shy;nalität</h3>
    <p><em>Kompetenz durch Standards und lebenslanges Lernen</em></p>
    <p>Die bestmögliche Versorgung kranker und verletzter Menschen ist unser oberstes Ziel. Dafür handeln wir mit hoher Kompetenz, klaren Standards und professioneller Haltung, auch in herausfordernden Situationen. Grundlage unseres Handelns ist lebenslanges Lernen und die Orientierung an aktuellen wissenschaftlichen Erkenntnissen und Leitlinien.</p>
  </article>
  <article data-tint="yellow">
    <img src="${asset("img/anspruch.jpg")}" alt="Rettungswagen auf einer Landstraße">
    <h3>Unser Anspruch</h3>
    <p><em>Zuverlässige Hilfe, jederzeit für die Menschen im Landkreis Cuxhaven</em></p>
    <p>Wir sind für die Menschen im Landkreis Cuxhaven da, jederzeit, zuverlässig und mit hoher fachlicher Kompetenz. Unser Handeln ist geprägt von Verantwortung, Menschlichkeit und dem gemeinsamen Ziel, Leben zu retten und zu schützen.</p>
  </article>
  <article>
    <img src="${asset("img/zukunft.jpg")}" alt="Ausbilderin erklärt einer Teilnehmerin ein Skelettmodell">
    <h3>Zukunfts&shy;orientierung</h3>
    <p><em>Innovativ handeln, nachhaltig Zukunft sichern</em></p>
    <p>Wir gestalten den Rettungsdienst von morgen aktiv mit. Durch kontinuierliche Aus- und Fortbildung, Innovation und mutige Impulse entwickeln wir unsere Arbeit stetig weiter. Nachhaltigkeit und ein verantwortungsvoller Umgang mit Ressourcen sind für uns wichtige Grundlagen, um den Rettungsdienst langfristig zukunftsfähig zu gestalten.</p>
  </article>
  <article data-tint="yellow">
    <img src="${asset("img/teamarbeit.jpg")}" alt="Team versorgt eine Person auf einer Trage am Hafen">
    <h3>Teamarbeit</h3>
    <p><em>Gemeinsam erfolgreich durch Zusammenarbeit aller Bereiche</em></p>
    <p>Unser Erfolg basiert auf dem Zusammenspiel aller Bereiche, nicht nur im Rettungsdienst, sondern ebenso in der Verwaltung und im Bildungszentrum. Dabei leben wir einen modernen, respektvollen Führungsstil, der auf Wertschätzung, offene Kommunikation und Zusammenarbeit auf Augenhöhe basiert.</p>
  </article>
`;

const css = `
:host {
  --teal: #004a68;
  --yellow: #f0ec6d;
  --ease: cubic-bezier(.5, -.25, .25, 1.25);
  display: block;
  container-type: inline-size;
  color: var(--teal);
  font-family: var(--rdc-font, inherit);
}
.wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(1.25rem, 3cqi, 2.25rem) clamp(1.5rem, 5cqi, 4rem);
  align-items: center;
}
.hint {
  grid-column: 1 / -1;
  justify-self: start;
  margin: 0;
  padding: .35em 1em;
  border: 1.5px solid;
  border-radius: 9em;
  font-size: clamp(1rem, .9rem + .3cqi, 1.125rem);
  font-weight: 700;
  line-height: 1.3;
}
@container (max-width: 720px) {
  .wrap { grid-template-columns: minmax(0, 1fr); }
}

.stage {
  position: relative;
  container-type: inline-size;
  aspect-ratio: 1;
  width: 100%;
  max-width: 560px;
  margin-inline: auto;
}
.bubble {
  --r: 36.8cqi;
  --a: calc((var(--slot) - 1) * 360deg / var(--n) - 90deg);
  position: absolute;
  left: 50%;
  top: 50%;
  width: 40.8cqi;
  aspect-ratio: 1;
  translate: calc(-50% + cos(var(--a)) * var(--r)) calc(-50% + sin(var(--a)) * var(--r));
  scale: .645;
  transition: translate .8s var(--ease), scale .8s var(--ease);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.bubble[aria-current="true"] { --r: 0cqi; scale: 1; z-index: 1; cursor: default; }
.bubble:focus-visible { outline: 2px solid transparent; }
.bubble:focus-visible .face { box-shadow: 0 0 0 .5cqi #fff, 0 0 0 1.4cqi var(--teal); }

.face {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 50%;
  animation: pop .9s var(--ease) calc(var(--i) * 90ms) backwards paused;
}
.in .face { animation-play-state: running; }
@keyframes pop {
  from { transform: scale(0); opacity: 0; }
}

img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale .8s var(--ease);
}
@media (hover: hover) {
  .bubble:not([aria-current="true"]):hover { scale: .69; }
  .bubble:not([aria-current="true"]):hover img { scale: 1.08; }
}
.tint::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(var(--tint), transparent 50%);
}
.title {
  position: absolute;
  inset: 57.8% 0 0;
  z-index: 2;
  display: grid;
  place-items: center;
  padding: 0 12% 9%;
  background: rgb(0 74 104 / .85);
  color: #fff;
  font-size: max(17px, 3.95cqi);
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
  transition: opacity .5s;
}
[aria-current="true"] .title { opacity: 0; }

.panel { display: grid; }
.panel > section {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
  translate: 0 1rem;
  transition: opacity .3s, translate .3s, visibility 0s .3s;
}
.panel > section.on {
  visibility: visible;
  opacity: 1;
  translate: 0 0;
  transition: opacity .5s .25s, translate .5s .25s;
}
h3 {
  margin: 0 0 .6em;
  font-size: clamp(1.8rem, 1.2rem + 2.2cqi, 2.6rem);
  font-weight: 700;
  line-height: 1.15;
}
h3::after {
  content: "";
  display: block;
  width: 2.25rem;
  height: 3px;
  margin-top: .5em;
  background: var(--yellow);
}
p { margin: 0 0 .5em; font-size: clamp(1rem, .9rem + .4cqi, 1.2rem); line-height: 1.4; }
em { display: block; position: relative; padding-left: 1.3em; }
em::before { content: "→"; content: "→" / ""; position: absolute; left: 0; font-style: normal; }

@media (prefers-reduced-motion: reduce) {
  *, *::before { animation: none !important; transition-duration: 0s !important; transition-delay: 0s !important; }
}
`;

class RdcLeitbild extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    if (!this.querySelector(":scope > article")) this.innerHTML = content;
    const articles = [...this.querySelectorAll(":scope > article")];
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${css}</style><div class="wrap"><p class="hint">Klick dich durch unser Leitbild</p><div class="stage"></div><div class="panel" aria-live="polite"></div></div>`;
    const [, stage, panel] = root.querySelector(".wrap").children;
    stage.style.setProperty("--n", articles.length - 1);

    this.bubbles = articles.map((article, i) => {
      const img = article.querySelector("img");
      const bubble = document.createElement("button");
      bubble.className = "bubble";
      bubble.style.setProperty("--i", i);
      bubble.style.setProperty("--slot", i);
      bubble.innerHTML = `<span class="face"><span class="title"></span></span>`;
      if (img) bubble.firstChild.prepend(Object.assign(img.cloneNode(), { alt: "" }));
      if (i) {
        bubble.firstChild.classList.add("tint");
        bubble.style.setProperty("--tint", `var(--${article.dataset.tint ?? "teal"})`);
      }
      bubble.querySelector(".title").textContent = article.dataset.label ?? article.querySelector("h3")?.textContent ?? "";
      bubble.onclick = () => {
        this.select(i);
        if (panel.offsetTop >= stage.offsetTop + stage.offsetHeight) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
      };
      stage.append(bubble);

      const section = document.createElement("section");
      const copy = article.cloneNode(true);
      copy.querySelectorAll("img").forEach((el) => el.remove());
      section.append(...copy.children);
      panel.append(section);
      return bubble;
    });

    stage.onkeydown = (e) => e.key === "Escape" && this.select(0);
    new IntersectionObserver(([entry], io) => {
      if (!entry.isIntersecting) return;
      stage.classList.add("in");
      io.disconnect();
    }).observe(stage);
    this.select(0);
  }

  select(i) {
    const prev = this.bubbles[this.current];
    const next = this.bubbles[i];
    if (prev && prev !== next) prev.style.setProperty("--slot", next.style.getPropertyValue("--slot"));
    this.current = i;
    this.bubbles.forEach((bubble, j) => bubble.setAttribute("aria-current", j === i));
    this.shadowRoot.querySelectorAll("section").forEach((s, j) => s.classList.toggle("on", j === i));
  }
}

customElements.define("rdc-leitbild", RdcLeitbild);
