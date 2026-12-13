import { geoOrthographic, geoPath } from './geo-projection.js';
import { coast } from './land-outline.js';

const asset = (path) => new URL(path, import.meta.url).href;
const edgeMask = asset('./edge-mask.svg');

const destinations = [
  {
    "name": "Бангладеш",
    "photos": [
      "./photos/bangladesh/01.webp",
      "./photos/bangladesh/02.webp",
      "./photos/bangladesh/03.webp",
      "./photos/bangladesh/04.webp",
      "./photos/bangladesh/05.webp",
      "./photos/bangladesh/06.webp",
      "./photos/bangladesh/07.webp",
      "./photos/bangladesh/08.webp",
      "./photos/bangladesh/09.webp",
      "./photos/bangladesh/10.webp",
      "./photos/bangladesh/11.webp",
      "./photos/bangladesh/12.webp"
    ],
    "cover": "./6d6a9f5c0bf793.webp",
    "longitude": 90.41,
    "latitude": 23.81
  },
  {
    "name": "Египет",
    "photos": [
      "./photos/egypt/01.webp",
      "./photos/egypt/02.webp",
      "./photos/egypt/03.webp",
      "./photos/egypt/04.webp",
      "./photos/egypt/05.webp",
      "./photos/egypt/06.webp",
      "./photos/egypt/07.webp",
      "./photos/egypt/08.webp",
      "./photos/egypt/09.webp"
    ],
    "cover": "./671903084e2c61.webp",
    "longitude": 33.127,
    "latitude": 28.407
  },
  {
    "name": "Турция",
    "photos": [
      "./photos/turkey/01.webp",
      "./photos/turkey/02.webp",
      "./photos/turkey/03.webp",
      "./photos/turkey/04.webp",
      "./photos/turkey/05.webp",
      "./photos/turkey/06.webp",
      "./photos/turkey/07.webp",
      "./photos/turkey/08.webp",
      "./photos/turkey/09.webp",
      "./photos/turkey/10.webp"
    ],
    "cover": "./c52206717237c2.webp",
    "longitude": 29.92,
    "latitude": 36.457
  },
  {
    "name": "Грузия",
    "photos": [
      "./photos/georgia/01.webp",
      "./photos/georgia/02.webp",
      "./photos/georgia/03.webp",
      "./photos/georgia/04.webp",
      "./photos/georgia/05.webp",
      "./photos/georgia/06.webp",
      "./photos/georgia/07.webp",
      "./photos/georgia/08.webp",
      "./photos/georgia/09.webp",
      "./photos/georgia/10.webp",
      "./photos/georgia/11.webp",
      "./photos/georgia/12.webp",
      "./photos/georgia/13.webp",
      "./photos/georgia/14.webp",
      "./photos/georgia/15.webp",
      "./photos/georgia/16.webp"
    ],
    "cover": "./6815e59569878d.webp",
    "longitude": 43.215,
    "latitude": 41.685
  },
  {
    "name": "Дубай",
    "country": "ОАЭ",
    "photos": [
      "./photos/uae/01.webp",
      "./photos/uae/02.webp",
      "./photos/uae/03.webp",
      "./photos/uae/04.webp",
      "./photos/uae/05.webp",
      "./photos/uae/06.webp",
      "./photos/uae/13.webp"
    ],
    "cover": "./photos/uae/dubai/cover.webp",
    "longitude": 55.2708,
    "latitude": 25.2048
  },
  {
    "name": "Абу-Даби",
    "country": "ОАЭ",
    "photos": [
      "./photos/uae/07.webp",
      "./photos/uae/08.webp",
      "./photos/uae/09.webp",
      "./photos/uae/10.webp",
      "./photos/uae/11.webp",
      "./photos/uae/12.webp",
      "./photos/uae/14.webp",
      "./photos/uae/15.webp"
    ],
    "cover": "./photos/uae/abu-dhabi/cover.webp",
    "longitude": 54.3773,
    "latitude": 24.4539
  },
  {
    "name": "Маврикий",
    "photos": [
      "./photos/mauritius/01.webp",
      "./photos/mauritius/02.webp",
      "./photos/mauritius/03.webp",
      "./photos/mauritius/04.webp",
      "./photos/mauritius/05.webp",
      "./photos/mauritius/06.webp",
      "./photos/mauritius/07.webp",
      "./photos/mauritius/08.webp",
      "./photos/mauritius/09.webp",
      "./photos/mauritius/10.webp",
      "./photos/mauritius/11.webp",
      "./photos/mauritius/12.webp",
      "./photos/mauritius/13.webp",
      "./photos/mauritius/14.webp",
      "./photos/mauritius/15.webp"
    ],
    "longitude": 57.55,
    "latitude": -20.3,
    "cover": "./photos/mauritius/cover.webp"
  },
  {
    "name": "Беларусь",
    "photos": [
      "./photos/belarus/01.webp",
      "./photos/belarus/02.webp",
      "./photos/belarus/03.webp",
      "./photos/belarus/04.webp",
      "./photos/belarus/05.webp",
      "./photos/belarus/06.webp",
      "./photos/belarus/07.webp",
      "./photos/belarus/08.webp",
      "./photos/belarus/09.webp",
      "./photos/belarus/10.webp"
    ],
    "cover": "./0c3d1e7aae4a4f.webp",
    "longitude": 27.56,
    "latitude": 53.9
  },
  {
    "name": "Мальдивы",
    "photos": [
      "./photos/maldives/01.webp",
      "./photos/maldives/02.webp",
      "./photos/maldives/03.webp",
      "./photos/maldives/04.webp",
      "./photos/maldives/05.webp",
      "./photos/maldives/06.webp",
      "./photos/maldives/07.webp"
    ],
    "cover": "./8d9753a4f30e79.webp",
    "longitude": 73.0,
    "latitude": 5.6
  },
  {
    "name": "Пекин",
    "country": "Китай",
    "photos": [
      "./photos/china/beijing/01.webp",
      "./photos/china/beijing/02.webp",
      "./photos/china/beijing/03.webp",
      "./photos/china/beijing/04.webp",
      "./photos/china/beijing/05.webp",
      "./photos/china/beijing/06.webp",
      "./photos/china/beijing/07.webp",
      "./photos/china/beijing/08.webp",
      "./photos/china/beijing/09.webp",
      "./photos/china/beijing/10.webp",
      "./photos/china/beijing/11.webp",
      "./photos/china/beijing/12.webp",
      "./photos/china/beijing/13.webp",
      "./photos/china/beijing/14.webp"
    ],
    "cover": "./photos/china/beijing/cover.webp",
    "longitude": 116.4074,
    "latitude": 39.9042
  },
  {
    "name": "Хайнань",
    "country": "Китай",
    "photos": [
      "./photos/china/hainan/01.webp",
      "./photos/china/hainan/02.webp",
      "./photos/china/hainan/03.webp",
      "./photos/china/hainan/04.webp",
      "./photos/china/hainan/05.webp"
    ],
    "cover": "./photos/china/hainan/cover.webp",
    "longitude": 109.5119,
    "latitude": 18.2528
  },
  {
    "name": "Шанхай",
    "country": "Китай",
    "photos": [
      "./photos/china/shanghai/01.webp",
      "./photos/china/shanghai/02.webp",
      "./photos/china/shanghai/03.webp",
      "./photos/china/shanghai/04.webp",
      "./photos/china/shanghai/05.webp",
      "./photos/china/shanghai/06.webp",
      "./photos/china/shanghai/07.webp",
      "./photos/china/shanghai/08.webp",
      "./photos/china/shanghai/09.webp",
      "./photos/china/shanghai/10.webp",
      "./photos/china/shanghai/11.webp",
      "./photos/china/shanghai/12.webp",
      "./photos/china/shanghai/13.webp",
      "./photos/china/shanghai/14.webp",
      "./photos/china/shanghai/15.webp"
    ],
    "cover": "./photos/china/shanghai/cover.webp",
    "longitude": 121.4737,
    "latitude": 31.2304
  },
  {
    "name": "Иордания",
    "photos": [
      "./photos/jordan/01.webp",
      "./photos/jordan/02.webp",
      "./photos/jordan/03.webp",
      "./photos/jordan/04.webp",
      "./photos/jordan/05.webp",
      "./photos/jordan/06.webp",
      "./photos/jordan/07.webp",
      "./photos/jordan/08.webp"
    ],
    "cover": "./0ef0cfdbd4c92f.webp",
    "longitude": 35.22,
    "latitude": 29.93
  }
];

const countryCount = new Set(destinations.map(({ country, name }) => country ?? name)).size;

const radians = Math.PI / 180;
const viewStart = { longitude: 61 * radians, latitude: 22 * radians, zoom: 1 };
const zoomStops = [1, 1.45, 2.05, 2.8, 3.8, 5.2];
const maxZoom = zoomStops.at(-1);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const longitudeDelta = (value) => Math.atan2(Math.sin(value), Math.cos(value));

function groupPins(points, minimumGap, previousGroups) {
  const groups = [];
  const previousAnchors = new Map();
  for (const { anchor, members } of previousGroups) {
    if (members.length > 1) previousAnchors.set(anchor.pin, previousAnchors.size);
  }
  const priority = (point) => previousAnchors.get(point.pin) ?? previousAnchors.size;
  points.sort((a, b) => priority(a) - priority(b) || b.depth - a.depth);

  for (const point of points) {
    const group = groups.find(({ anchor }) =>
      Math.hypot(anchor.x - point.x, anchor.y - point.y) < minimumGap
    );
    if (group) group.members.push(point);
    else groups.push({ anchor: point, members: [point] });
  }
  return groups;
}

class TravelMap extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) {
      const embedded = this.hasAttribute('embedded');
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
:host {
  display: block;
  width: 100%;
  min-width: 0;
  color: var(--page-text, #171a20);
  font: inherit;
  text-align: left;
  --travel-gutter: var(--travel-content-gutter, clamp(20px, 5vw, 48px));
  --globe-panel: #ebebeb;
  --globe-control: #efefef;
  --globe-muted: #5b5b5b;
  --globe-line: #1111111f;
}
:host([data-globe-dark]) {
  --globe-panel: #202020;
  --globe-control: #292929;
  --globe-muted: #aaa;
  --globe-line: #ffffff24;
}
*, *::before, *::after { box-sizing: border-box; }
button, select { font: inherit; color: inherit; }
button { cursor: pointer; -webkit-tap-highlight-color: transparent; }
button:focus, select:focus, .stage:focus, .dialog-head h2:focus, .dialog-content:focus { outline: none; }
.travel-card:has(.stage:focus-visible) .travel-hint { color: var(--page-text); font-weight: 600; }
.travel-card {
  position: relative;
  isolation: isolate;
}
.travel-heading { padding: var(--travel-heading-top, clamp(24px, 5vw, 46px)) var(--travel-gutter) 0; }
.travel-heading :is(h2, h3) {
  margin: 0;
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 500;
  letter-spacing: -.055em;
  line-height: 1.04;
}
.travel-heading p, .travel-hint { color: var(--globe-muted); margin: 10px 0 0; }
.travel-heading p { font-size: 15px; }
.stage {
  --globe-diameter: 0px;
  --globe-mask-size: 0px;
  position: relative;
  height: clamp(320px, 51vw, 560px);
  overflow: hidden;
  isolation: isolate;
}
.globe-surface, .pin-layer, .globe-scene { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.globe-scene {
  --globe-mask: url('${edgeMask}') center / var(--globe-mask-size) var(--globe-mask-size) no-repeat;
  -webkit-mask: var(--globe-mask);
  mask: var(--globe-mask);
}

.ocean-lit { stop-color: #bcbcbc; }
.ocean-shadow { stop-color: #929292; }
.land-lit { stop-color: #eeeeee; }
.land-shadow { stop-color: #cecece; }
:host([data-globe-dark]) .ocean-lit { stop-color: #3b3b3b; }
:host([data-globe-dark]) .ocean-shadow { stop-color: #212121; }
:host([data-globe-dark]) .land-lit { stop-color: #818181; }
:host([data-globe-dark]) .land-shadow { stop-color: #585858; }
.globe-touch {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--globe-diameter);
  height: var(--globe-diameter);
  transform: translate(-50%, -50%);
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  cursor: grab;
}
.stage.is-dragging .globe-touch, .stage.is-dragging .pin { cursor: grabbing; }
.pin {
  position: absolute;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 0;
  padding: 0;
  border-radius: 50%;
  background: #e9e9e9 center / cover;
  pointer-events: auto;
  touch-action: none;
  -webkit-touch-callout: none;
  transform: translate(-50%, -50%);
}
.pin::after { content: ''; position: absolute; inset: -4px; }
.pin:focus-visible {
  z-index: 20 !important;
  outline: 2px solid var(--page-text);
  outline-offset: 2px;
}
@media (hover: hover) {
  .pin:hover { z-index: 20 !important; }
}
@media (width > 540px) and (hover: hover) and (pointer: fine) {
  .pin { transition: transform .2s cubic-bezier(.22,1,.36,1); }
  .pin:hover { transform: translate(-50%, -50%) scale(1.1); }
}
.pin-count {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 21px;
  height: 21px;
  display: grid;
  place-items: center;
  padding: 0 4px;
  border-radius: 50%;
  background: #fff;
  color: #242424;
  font-size: 11px;
  font-weight: 650;
}
.pin[hidden], .pin-count[hidden], .stage[hidden], .travel-hint[hidden] { display: none; }
.close {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--globe-panel);
}
.close svg { width: 20px; height: 20px; }
.close-title { display: none; }
.travel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding: 12px var(--travel-gutter) clamp(20px, 4vw, 32px);
}
.travel-hint { margin: 0; font-size: 13px; }
.country-select {
  min-height: 40px;
  padding: 5px 12px;
  border: 1px solid var(--globe-line);
  border-radius: 12px;
  background: var(--globe-control);
  cursor: pointer;
  font-size: 14px;
}
dialog {
  --sheet-gutter: clamp(20px, 4vw, 32px);
  --gallery-button-top: 7px;
  --gallery-button-height: 56px;
  width: min(460px, calc(100% - 32px));
  max-height: min(85dvh, 780px);
  border: 0;
  border-radius: 24px;
  padding: 0;
  background: var(--page-bg, #fff);
  color: inherit;
  box-shadow: 0 24px 80px #00000040;
  overflow: hidden;
}
dialog[open] { display: flex; flex-direction: column; }
.sheet-panel { display: contents; }
dialog:has(.gallery) { width: min(760px, calc(100% - 32px)); }
dialog::backdrop { background: #00000066; }
.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex: none;
  gap: 12px;
  padding: 18px var(--sheet-gutter) 10px;
}
.dialog-head h2 {
  align-self: center;
  margin: 0;
  font-size: clamp(27px, 4vw, 38px);
  line-height: 1.1;
  letter-spacing: -.045em;
  font-weight: 550;
}
.dialog-content {
  min-height: 0;
  padding: 0 var(--sheet-gutter) var(--sheet-gutter);
  overflow-y: auto;
  overscroll-behavior: contain;
}
@media (width > 540px) {
  dialog:has(.gallery) .dialog-head { display: contents; }
  dialog:has(.gallery) .dialog-head::before { content: none; }
  dialog:has(.gallery) .dialog-head h2 {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  dialog:has(.gallery) .close {
    position: absolute;
    z-index: 2;
    top: var(--gallery-button-top);
    left: 50%;
    translate: -50% 0;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    width: auto;
    max-width: calc(100% - 2 * var(--sheet-gutter));
    height: var(--gallery-button-height);
    padding: 4px 16px 4px 24px;
    border-radius: 100px;
    background: #d3d5d9;
    color: var(--page-text, #171a20);
    box-shadow: inset 0 1px #ffffffb3, 0 14px 36px #1111110e;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.25;
    letter-spacing: -.025em;
    transition: transform .42s cubic-bezier(.22,1,.36,1);
  }
  :host([data-globe-dark]) dialog:has(.gallery) .close {
    background: var(--theme-control-bg, var(--globe-panel));
    box-shadow: inset 0 1px #ffffff1f, 0 14px 36px #00000038;
  }
  dialog:has(.gallery) .close:active { transform: scale(.96); }
  dialog:has(.gallery) .close:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
  dialog:has(.gallery) .close-title {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  dialog:has(.gallery) .close svg {
    flex: 0 0 20px;
    translate: 0 2px;
    transition: transform .18s ease;
  }
  dialog:has(.gallery) .close:active svg { transform: scale(.94); }
  dialog:has(.gallery) .dialog-content {
    padding-top: calc(var(--gallery-button-top) + var(--gallery-button-height) + 22px);
  }
}
.gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.gallery-row { display: contents; }
.gallery figure { margin: 0; min-width: 0; }
.gallery img:not([src]) { color: transparent; }
.gallery img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 14px;
  background: var(--globe-panel);
}
.cluster-list { display: grid; gap: 8px; margin-top: 6px; }
.cluster-list button { text-align: left; padding: 12px 16px; border-radius: 12px; background: var(--globe-panel); border: 1px solid var(--globe-line); }
dialog:not(:has(.gallery)) .close:focus-visible, .cluster-list button:focus-visible {
  color: var(--page-bg);
  background: var(--page-text);
}
.country-select:focus-visible {
  background: color-mix(in srgb, var(--page-text) 18%, var(--globe-control));
}
@media (hover: hover) {
  dialog:not(:has(.gallery)) .close:hover:not(:focus-visible) { background: color-mix(in srgb, var(--page-text) 14%, var(--globe-panel)); }
}
@keyframes sheet-in {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
@keyframes sheet-backdrop-out {
  to { background: transparent; }
}
@keyframes sheet-shadow-in {
  0%, 74% { opacity: 1; }
  100% { opacity: 0; }
}
@media (width > 540px) {
  :host([embedded]) .stage {
    height: auto;
    aspect-ratio: 1;
  }
}
@media (max-width: 540px) {
  .stage {
    width: calc(100% + 2 * var(--page-gutter, 16px));
    margin-inline: calc(-1 * var(--page-gutter, 16px));
    height: auto;
    aspect-ratio: 1;
  }
  .pin { width: 34px; height: 34px; }
  .pin-count { min-width: 18px; height: 18px; }
  .travel-footer { padding-top: 8px; }
  dialog, dialog:has(.gallery) {
    --sheet-gutter: 20px;
    --sheet-duration: 420ms;
    --sheet-easing: cubic-bezier(.25,.65,.3,1);
    inset: 0;
    width: 100%;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    border-radius: 24px 24px 0 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  dialog::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: 0 -14px 36px #00000040, 0 -3px 12px #00000020;
    pointer-events: none;
    opacity: 0;
  }
  .sheet-panel {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
    position: relative;
    border-radius: inherit;
    background: var(--page-bg);
    overflow: hidden;
  }
  dialog[open] { animation: sheet-in var(--sheet-duration) var(--sheet-easing) backwards; }
  dialog[open]::before { animation: sheet-shadow-in var(--sheet-duration) linear; }
  dialog[open][data-closing], dialog[open][data-sheet-gesture] { animation: none; }
  dialog[open][data-sheet-gesture] { transform: translateY(var(--sheet-drag-y, 0px)); }
  dialog[open][data-closing]::backdrop { animation: sheet-backdrop-out var(--sheet-duration) var(--sheet-easing) both; }
  .dialog-head {
    touch-action: pan-x;
    position: relative;
    z-index: 1;
    padding-top: calc(15px + env(safe-area-inset-top));
    padding-inline: max(var(--sheet-gutter), env(safe-area-inset-left))
                    max(var(--sheet-gutter), env(safe-area-inset-right));
    background: var(--page-bg);
    box-shadow: 0 7px 12px -12px #00000050;
  }
  .dialog-head::before {
    content: '';
    position: absolute;
    top: calc(5px + env(safe-area-inset-top));
    left: 50%;
    width: 32px;
    height: 4px;
    transform: translateX(-50%);
    border-radius: 999px;
    background: var(--globe-muted);
    opacity: .42;
    pointer-events: none;
  }
  .close:focus-visible {
    color: var(--page-bg);
    background: var(--page-text);
  }
  .dialog-content {
    flex: 1;
    padding-inline: max(var(--sheet-gutter), env(safe-area-inset-left))
                    max(var(--sheet-gutter), env(safe-area-inset-right));
    padding-bottom: max(24px, calc(12px + env(safe-area-inset-bottom)));
  }
  .gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; }
}
@media (width > 540px) and (pointer: fine) {
  dialog:has(.gallery) {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }
  dialog:has(.gallery)::backdrop {
    background: color-mix(in srgb, var(--page-bg, #fff) 70%, transparent);
    backdrop-filter: blur(3px);
  }
  dialog:has(.gallery) .dialog-content {
    flex: 1;
    padding-inline: clamp(36px, 8vw, 130px);
    padding-bottom: 96px;
    overflow-x: hidden;
    scrollbar-width: none;
  }
  dialog:has(.gallery) .dialog-content::-webkit-scrollbar { display: none; }
  .gallery {
    --card-gap: clamp(18px, 5vw, 80px);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(30px, 5vw, 76px);
    max-width: 1280px;
    margin-inline: auto;
  }
  .gallery-row {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: var(--card-gap);
  }
  .gallery figure {
    flex: 0 1 calc((100% - 2 * var(--card-gap)) / 3);
    max-width: 320px;
    transform: rotate(var(--card-angle));
  }
  .gallery figure:nth-child(2) { margin-top: clamp(18px, 4vw, 56px); }
  .gallery figure:nth-child(3) { margin-top: 16px; }
  .gallery-card {
    animation: travel-card-pop 1s linear both;
    animation-delay: calc(80ms + var(--card-index) * 60ms);
  }
  .gallery img {
    border-radius: 24px;
    box-shadow: 0 12px 30px -8px #0005;
  }
}
@keyframes travel-card-pop {
  0% { transform: scale(0); }
  1.66667% { transform: scale(0.027859); }
  3.33333% { transform: scale(0.092451); }
  5.00000% { transform: scale(0.183752); }
  6.66667% { transform: scale(0.292547); }
  8.33333% { transform: scale(0.410675); }
  10.00000% { transform: scale(0.531173); }
  11.66667% { transform: scale(0.648343); }
  13.33333% { transform: scale(0.757751); }
  15.00000% { transform: scale(0.856173); }
  16.66667% { transform: scale(0.941496); }
  18.33333% { transform: scale(1.012588); }
  20.00000% { transform: scale(1.069160); }
  21.66667% { transform: scale(1.111611); }
  23.33333% { transform: scale(1.140872); }
  25.00000% { transform: scale(1.158265); }
  26.66667% { transform: scale(1.165368); }
  28.33333% { transform: scale(1.163895); }
  30.00000% { transform: scale(1.155596); }
  31.66667% { transform: scale(1.142172); }
  33.33333% { transform: scale(1.125213); }
  35.00000% { transform: scale(1.106152); }
  36.66667% { transform: scale(1.086228); }
  38.33333% { transform: scale(1.066476); }
  40.00000% { transform: scale(1.047720); }
  41.66667% { transform: scale(1.030578); }
  43.33333% { transform: scale(1.015479); }
  45.00000% { transform: scale(1.002674); }
  46.66667% { transform: scale(0.992271); }
  48.33333% { transform: scale(0.984248); }
  50.00000% { transform: scale(0.978485); }
  51.66667% { transform: scale(0.974790); }
  53.33333% { transform: scale(0.972915); }
  55.00000% { transform: scale(0.972585); }
  56.66667% { transform: scale(0.973510); }
  58.33333% { transform: scale(0.975403); }
  60.00000% { transform: scale(0.977992); }
  61.66667% { transform: scale(0.981028); }
  63.33333% { transform: scale(0.984291); }
  65.00000% { transform: scale(0.987595); }
  66.66667% { transform: scale(0.990788); }
  68.33333% { transform: scale(0.993753); }
  70.00000% { transform: scale(0.996407); }
  71.66667% { transform: scale(0.998695); }
  73.33333% { transform: scale(1.000590); }
  75.00000% { transform: scale(1.002087); }
  76.66667% { transform: scale(1.003199); }
  78.33333% { transform: scale(1.003954); }
  80.00000% { transform: scale(1.004388); }
  81.66667% { transform: scale(1.004547); }
  83.33333% { transform: scale(1.004477); }
  85.00000% { transform: scale(1.004227); }
  86.66667% { transform: scale(1.003842); }
  88.33333% { transform: scale(1.003366); }
  90.00000% { transform: scale(1.002837); }
  91.66667% { transform: scale(1.002289); }
  93.33333% { transform: scale(1.001750); }
  95.00000% { transform: scale(1.001240); }
  96.66667% { transform: scale(1.000777); }
  98.33333% { transform: scale(1.000371); }
  100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
</style>
        <section class="travel-card"${embedded ? '' : ' aria-labelledby="travel-heading"'}>
          ${embedded ? '' : `<header class="travel-heading">
            <h2 id="travel-heading">Мои путешествия</h2>
            <p>${countryCount} стран, в которых я побывал</p>
          </header>`}
          <div class="stage" tabindex="0" role="group" aria-label="Глобус путешествий"${embedded ? '' : ' aria-describedby="globe-hint"'}>
            <div class="globe-scene">
              <svg class="globe-surface" aria-hidden="true" focusable="false">
                <defs>
                  <radialGradient id="ocean-light" cx="34%" cy="28%" r="77%">
                    <stop class="ocean-lit" offset="0"/>
                    <stop class="ocean-shadow" offset="1"/>
                  </radialGradient>
                  <radialGradient id="land-light" cx=".34" cy=".28" r=".77" gradientUnits="userSpaceOnUse">
                    <stop class="land-lit" offset="0"/>
                    <stop class="land-shadow" offset="1"/>
                  </radialGradient>
                  <clipPath id="globe-horizon"><circle/></clipPath>
                </defs>
                <circle class="ocean" fill="url(#ocean-light)"/>
                <path class="coast" fill="url(#land-light)" clip-path="url(#globe-horizon)"/>
              </svg>
              <div class="globe-touch"></div>
              <div class="pin-layer"></div>
            </div>
          </div>
          ${embedded ? '' : `<footer class="travel-footer">
            <p class="travel-hint" id="globe-hint">Проведи по глобусу · Сведи или разведи два пальца для масштаба</p>
            <select class="country-select" aria-label="Выбрать место">
              <option value="">Все места</option>
            </select>
          </footer>`}
        </section>
        <dialog aria-labelledby="travel-dialog-title">
          <div class="sheet-panel">
            <div class="dialog-head">
              <h2 id="travel-dialog-title" tabindex="-1" autofocus></h2>
              <button type="button" class="close" aria-label="Закрыть"><span class="close-title"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
            </div>
            <div class="dialog-content"></div>
          </div>
        </dialog>`;
    }
    this.setup();
  }

  disconnectedCallback() { this.cleanup?.(); }

  setup() {
    const root = this.shadowRoot;
    const find = (selector) => root.querySelector(selector);
    const stage = find('.stage');
    const heading = find('.travel-heading');
    const compactLayout = matchMedia('(max-width: 540px)');
    const desktopGallery = matchMedia('(width > 540px) and (pointer: fine)');
    const embedded = this.hasAttribute('embedded');
    const surface = find('.globe-surface');
    const coastline = find('.coast');
    const circles = [find('.ocean'), find('#globe-horizon circle')];
    const landLight = find('#land-light');
    const projection = geoOrthographic().clipAngle(90).precision(0.65);
    const path = geoPath(projection).digits(1);
    const touch = find('.globe-touch');
    const layer = find('.pin-layer');
    const select = find('select');
    const dialog = find('dialog');
    const content = find('.dialog-content');
    const dialogTitle = find('#travel-dialog-title');
    const dialogHead = find('.dialog-head');
    const closeTitle = find('.close-title');
    const close = find('.close');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const on = (target, type, listener, options = {}) =>
      target.addEventListener(type, listener, { ...options, signal: events.signal });
    let focusBeforeDialog;
    let previousOverflow;
    let closingAnimation;
    let sheetGesture;
    let sheetReturnAnimation;

    function syncCloseLabel() {
      const labeled = !compactLayout.matches && content.querySelector('.gallery');
      close.setAttribute('aria-label', labeled ? `${closeTitle.textContent} — закрыть галерею` : 'Закрыть');
    }

    on(compactLayout, 'change', syncCloseLabel);

    function showDialog(title) {
      dialogTitle.textContent = title;
      closeTitle.textContent = title;
      syncCloseLabel();
      if (!dialog.open) {
        focusBeforeDialog = root.activeElement;
        previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
      content.scrollTop = 0;
      dialogTitle.focus({ preventScroll: true });
    }

    const photoObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries, observer) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !target.dataset.src) continue;
        target.src = target.dataset.src;
        delete target.dataset.src;
        observer.unobserve(target);
      }
    }, { root: content, rootMargin: '220px 0px' }) : null;

    function makeGallery(photos, location) {
      const gallery = document.createElement('div');
      gallery.className = 'gallery';
      const angles = [-4, 3, -2, 4, -3];
      const rowCount = Math.round(photos.length / 2.5) || 1;
      let triples = Math.max(0, photos.length - rowCount * 2);
      let pairs = rowCount - triples;
      let preferPair = pairs >= triples;
      let index = 0;
      while (index < photos.length) {
        const row = document.createElement('div');
        row.className = 'gallery-row';
        const pair = pairs > 0 && (preferPair || triples === 0);
        if (pair) pairs--;
        else triples--;
        preferPair = !pair;
        for (const url of photos.slice(index, index + (pair ? 2 : 3))) {
          const figure = document.createElement('figure');
          figure.style.setProperty('--card-angle', `${angles[index % angles.length]}deg`);
          figure.style.setProperty('--card-index', index % 6);
          const card = document.createElement('div');
          card.className = 'gallery-card';
          const image = new Image();
          image.alt = `${location}, фото ${index + 1}`;
          image.decoding = 'async';
          if (index === 0) image.fetchPriority = 'high';
          if (index < (compactLayout.matches ? 2 : 3)) image.src = asset(url);
          else if (photoObserver) {
            image.dataset.src = asset(url);
            photoObserver.observe(image);
          } else {
            image.loading = 'lazy';
            image.src = asset(url);
          }
          card.append(image);
          figure.append(card);
          row.append(figure);
          index++;
        }
        gallery.append(row);
      }
      return gallery;
    }

    function showDestination(destination) {
      photoObserver?.disconnect();
      content.replaceChildren();
      if (destination.photos.length) content.append(makeGallery(destination.photos, destination.name));
      showDialog(destination.name);
    }

    if (select) {
      select.replaceChildren(new Option('Все места', ''));
      [...destinations].sort((a, b) => a.name.localeCompare(b.name, 'ru')).forEach((destination) => {
        select.add(new Option(destination.name, String(destinations.indexOf(destination))));
      });
      on(select, 'change', () => {
        if (select.value === '') return;
        showDestination(destinations[Number(select.value)]);
        select.value = '';
      });
    }
    function resetSheetGesture() {
      sheetGesture = undefined;
      sheetReturnAnimation?.cancel();
      sheetReturnAnimation = undefined;
      dialog.removeAttribute('data-sheet-gesture');
      dialog.style.removeProperty('--sheet-drag-y');
    }

    function resetSheetExit() {
      const animation = closingAnimation;
      closingAnimation = undefined;
      animation?.cancel();
      dialog.removeAttribute('data-closing');
    }

    function closeDialog() {
      if (!dialog.open || closingAnimation) return;
      if (!compactLayout.matches || reducedMotion.matches || typeof dialog.animate !== 'function') {
        dialog.close();
        return;
      }
      const style = getComputedStyle(dialog);
      const start = style.transform;
      const duration = parseFloat(style.getPropertyValue('--sheet-duration'));
      const easing = style.getPropertyValue('--sheet-easing').trim();
      dialog.setAttribute('data-closing', '');
      resetSheetGesture();
      const animation = dialog.animate([{ transform: start }, { transform: 'translateY(100%)' }], {
        duration,
        easing,
        fill: 'forwards'
      });
      closingAnimation = animation;
      const finish = () => {
        if (closingAnimation !== animation) return;
        dialog.close();
        resetSheetExit();
      };
      animation.finished.then(finish, finish);
    }

    on(dialog, 'touchstart', (event) => {
      if (!compactLayout.matches || closingAnimation || event.touches.length !== 1) return;
      if (!dialogHead.contains(event.target) && (!content.contains(event.target) || content.scrollTop > 1)) return;
      const touch = event.touches[0];
      sheetGesture = { id: touch.identifier, x: touch.clientX, y: touch.clientY, started: event.timeStamp, distance: 0 };
    }, { passive: true });

    on(dialog, 'touchmove', (event) => {
      const gesture = sheetGesture;
      if (!gesture || event.touches.length !== 1) return;
      const touch = event.touches[0];
      if (touch.identifier !== gesture.id) return;
      const dy = touch.clientY - gesture.y;
      const dx = touch.clientX - gesture.x;
      if (!gesture.dragging) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
        if (!event.cancelable || dy <= Math.abs(dx)) {
          sheetGesture = undefined;
          return;
        }
        sheetReturnAnimation?.cancel();
        sheetReturnAnimation = undefined;
        gesture.dragging = true;
        dialog.setAttribute('data-sheet-gesture', '');
      }
      if (event.cancelable) event.preventDefault();
      gesture.distance = Math.max(0, dy);
      dialog.style.setProperty('--sheet-drag-y', `${gesture.distance}px`);
    }, { passive: false });

    function finishSheetDrag(event) {
      const gesture = sheetGesture;
      if (!gesture || !Array.from(event.changedTouches).some((touch) => touch.identifier === gesture.id)) return;
      sheetGesture = undefined;
      if (!gesture.dragging) return;
      const velocity = gesture.distance / Math.max(1, event.timeStamp - gesture.started);
      if (event.type === 'touchend' && (gesture.distance >= 100 || (gesture.distance >= 42 && velocity >= .55))) {
        closeDialog();
        return;
      }
      dialog.style.setProperty('--sheet-drag-y', '0px');
      if (reducedMotion.matches || typeof dialog.animate !== 'function') return;
      const animation = dialog.animate([{ transform: `translateY(${gesture.distance}px)` },
        { transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' });
      sheetReturnAnimation = animation;
      animation.finished.then(() => {
        if (sheetReturnAnimation === animation) sheetReturnAnimation = undefined;
      }, () => {});
    }
    on(dialog, 'touchend', finishSheetDrag, { passive: true });
    on(dialog, 'touchcancel', finishSheetDrag, { passive: true });

    on(close, 'click', closeDialog);
    on(dialog, 'cancel', (event) => {
      event.preventDefault();
      closeDialog();
    });
    on(dialog, 'click', (event) => {
      const gallery = content.querySelector('.gallery');
      if (desktopGallery.matches && gallery &&
          (event.target === dialog || event.target === content || event.target.matches('.gallery, .gallery-row'))) {
        closeDialog();
        return;
      }
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog();
    });
    on(dialog, 'close', () => {
      resetSheetGesture();
      resetSheetExit();
      photoObserver?.disconnect();
      document.body.style.overflow = previousOverflow;
      const target = focusBeforeDialog?.isConnected && !focusBeforeDialog.hidden ? focusBeforeDialog : select ?? stage;
      target.focus({ preventScroll: true });
    });

    const view = { ...viewStart };
    const fingers = new Map();
    let mouse;
    let detailTimer;
    let frame = 0;
    let animation;
    let zoomTarget;
    let radius = 0;
    let baseRadius = 0;
    let layoutChanged = true;
    let dragging = false;
    let suppressClick = false;
    let pinch;
    let velocity = { x: 0, y: 0 };
    let detailedCoast = coast;
    let width = 0;
    let height = 0;
    let previousGroups = [];

    const pins = destinations.map((destination) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pin';
      button.hidden = true;
      button.style.backgroundImage = `url("${asset(destination.cover || destination.photos[0])}")`;
      const count = document.createElement('span');
      count.className = 'pin-count';
      count.setAttribute('aria-hidden', 'true');
      button.append(count);
      layer.append(button);
      return {
        ...destination, button, count,
        lon: destination.longitude * radians,
        lat: destination.latitude * radians,
        members: []
      };
    });

    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function draw(now) {
      frame = 0;
      if (!width || !height) return;
      if (animation && !animation(now)) {
        animation = null;
        zoomTarget = undefined;
      }

      const nextRadius = baseRadius * view.zoom;
      if (layoutChanged || nextRadius !== radius) {
        layoutChanged = false;
        radius = nextRadius;
        stage.style.setProperty('--globe-diameter', `${radius * 2}px`);
        surface.setAttribute('viewBox', `0 0 ${width} ${height}`);
        for (const circle of circles) {
          circle.setAttribute('cx', width / 2);
          circle.setAttribute('cy', height / 2);
          circle.setAttribute('r', radius);
        }
        landLight.setAttribute('gradientTransform',
          `translate(${width / 2 - radius} ${height / 2 - radius}) scale(${radius * 2})`);
        projection.translate([width / 2, height / 2]).scale(radius).clipExtent([[0, 0], [width, height]]);
      }
      projection.rotate([-view.longitude / radians, -view.latitude / radians]);
      clearTimeout(detailTimer);
      const moving = dragging || Boolean(animation);
      coastline.setAttribute('d', path(moving ? coast : detailedCoast) ?? '');
      if (moving) {
        detailTimer = setTimeout(() => {
          coastline.setAttribute('d', path(detailedCoast) ?? '');
        }, 120);
      }

      const cos = Math.cos(view.latitude);
      const sin = Math.sin(view.latitude);
      const points = pins.map((pin) => {
        const delta = pin.lon - view.longitude;
        const horizontal = Math.cos(pin.lat) * Math.cos(delta);
        const depth = Math.sin(pin.lat) * sin + horizontal * cos;
        const x = width / 2 + radius * Math.cos(pin.lat) * Math.sin(delta);
        const y = height / 2 - radius * (Math.sin(pin.lat) * cos - horizontal * sin);
        const horizon = clamp(depth / 0.18, 0, 1);
        const opacity = horizon * horizon * (3 - 2 * horizon);
        return { pin, x, y, depth, opacity };
      }).filter(({ x, y, opacity }) =>
        opacity > 0 && Math.hypot(x - width / 2, y - height / 2) < baseRadius + 32
      );

      const pinGap = width <= 540 ? 37 : 48;
      const groups = groupPins(points, pinGap, previousGroups).flatMap((group) => {
        if (view.zoom < maxZoom - 0.02 || group.members.length !== 2) return [group];
        const [first, second] = group.members;
        const x = (first.x + second.x) / 2;
        const y = (first.y + second.y) / 2;
        const gap = pinGap / 2 + 2;
        if (x < gap || x > width - gap || y < gap || y > height - gap) return [group];
        const angle = Math.atan2(second.y - first.y, second.x - first.x);
        const dx = Math.cos(angle) * gap;
        const dy = Math.sin(angle) * gap;
        const separation = [
          { ...first, x: x - dx, y: y - dy },
          { ...second, x: x + dx, y: y + dy },
        ];
        return separation.map((anchor) => ({ anchor, members: [anchor] }));
      });
      previousGroups = groups;
      const visible = new Set();
      for (const { anchor, members } of groups) {
        const { pin, x, y, depth, opacity } = anchor;
        const label = members.length > 1
          ? `${members.length} · ${members.map(({ pin }) => pin.name).join(', ')}`
          : pin.name;
        if (pin.button.getAttribute('aria-label') !== label) {
          pin.button.setAttribute('aria-label', label);
          pin.count.hidden = members.length === 1;
          pin.count.textContent = members.length;
        }
        pin.members = members;
        pin.button.hidden = false;
        pin.button.style.left = `${x}px`;
        pin.button.style.top = `${y}px`;
        pin.button.style.opacity = opacity;
        pin.button.style.zIndex = Math.round((depth + 0.2) * 10);
        const interactive = opacity >= 0.3 && Math.hypot(x - width / 2, y - height / 2) < baseRadius * .93;
        pin.button.tabIndex = interactive ? 0 : -1;
        pin.button.style.pointerEvents = interactive ? 'auto' : 'none';
        if (!interactive && root.activeElement === pin.button) stage.focus({ preventScroll: true });
        visible.add(pin);
      }
      for (const pin of pins) {
        if (visible.has(pin) || pin.button.hidden) continue;
        if (root.activeElement === pin.button) stage.focus({ preventScroll: true });
        pin.button.hidden = true;
      }
      if (animation) requestDraw();
    }

    function animateTo(destination) {
      animation = null;
      zoomTarget = undefined;
      if (reducedMotion.matches) {
        Object.assign(view, destination);
      } else {
        zoomTarget = destination.zoom;
        const from = { ...view };
        const distance = longitudeDelta(destination.longitude - from.longitude);
        const started = performance.now();
        animation = (now) => {
          const progress = clamp((now - started) / 470, 0, 1);
          const ease = 1 - (1 - progress) ** 3;
          view.longitude = longitudeDelta(from.longitude + distance * ease);
          view.latitude = from.latitude + (destination.latitude - from.latitude) * ease;
          view.zoom = from.zoom * (destination.zoom / from.zoom) ** ease;
          return progress < 1;
        };
      }
      requestDraw();
    }

    function stepZoom(direction) {
      const options = direction > 0 ? zoomStops : [...zoomStops].reverse();
      const zoom = options.find((stop) => (stop - (zoomTarget ?? view.zoom)) * direction > 0.02);
      if (zoom) animateTo({ ...view, zoom });
    }

    const showPinDestination = (destination) => {
      showDestination(destination);
      this.dispatchEvent(new Event('travel-pin-view'));
    };

    function openPin(pin, event) {
      if (suppressClick || !pin.members.length) return;
      if (pin.members.length === 1) {
        if (event.detail > 0) stage.focus({ preventScroll: true });
        showPinDestination(pin);
        return;
      }

      if (pin.members.length === 2) {
        const [first, second] = pin.members.map(({ pin }) => pin);
        const x = Math.cos(first.lat) * Math.cos(first.lon) + Math.cos(second.lat) * Math.cos(second.lon);
        const y = Math.cos(first.lat) * Math.sin(first.lon) + Math.cos(second.lat) * Math.sin(second.lon);
        const z = Math.sin(first.lat) + Math.sin(second.lat);
        animateTo({ longitude: Math.atan2(y, x), latitude: Math.atan2(z, Math.hypot(x, y)), zoom: maxZoom });
        return;
      }

      if (view.zoom < maxZoom - 0.02) {
        animateTo({
          longitude: pin.lon,
          latitude: pin.lat,
          zoom: Math.min(maxZoom, view.zoom * 1.65)
        });
        return;
      }

      const list = document.createElement('div');
      list.className = 'cluster-list';
      for (const { pin: member } of pin.members) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = member.name;
        button.onclick = () => showPinDestination(member);
        list.append(button);
      }
      content.replaceChildren(list);
      if (event.detail > 0) stage.focus({ preventScroll: true });
      showDialog('Места рядом');
    }

    pins.forEach((pin) => on(pin.button, 'click', (event) => openPin(pin, event)));

    function rotate(dx, dy) {
      view.longitude = longitudeDelta(view.longitude - dx);
      view.latitude = clamp(view.latitude + dy, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
      requestDraw();
    }

    on(stage, 'keydown', (event) => {
      if (event.target !== stage) return;
      const turns = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.16], ArrowDown: [0, 0.16] };
      if (event.key in turns) {
        animation = null;
        zoomTarget = undefined;
        rotate(...turns[event.key]);
      } else if (['+', '='].includes(event.key)) stepZoom(1);
      else if (event.key === '-') stepZoom(-1);
      else if (event.key === 'Home') animateTo(viewStart);
      else return;
      event.preventDefault();
    });

    on(stage, 'wheel', (event) => {
      if (!(event.ctrlKey || event.metaKey) || (event.target !== touch && !event.target.closest('.pin'))) return;
      event.preventDefault();
      animation = null;
      zoomTarget = undefined;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
      view.zoom = clamp(view.zoom * Math.exp(-delta * 0.008), 1, maxZoom);
      requestDraw();
    }, { passive: false });

    const point = (contact, time) => ({ x: contact.clientX, y: contact.clientY, time });
    const onGlobe = (target) => target === touch || Boolean(target.closest('.pin'));

    function beginInteraction() {
      animation = null;
      zoomTarget = undefined;
      suppressClick = false;
      velocity = { x: 0, y: 0 };
    }

    function startDrag() {
      dragging = true;
      suppressClick = true;
      stage.classList.add('is-dragging');
    }

    function moveGlobe(previous, current) {
      const dt = Math.max(12, current.time - previous.time);
      const sensitivity = Math.max(1, radius * 0.88);
      const x = (current.x - previous.x) / sensitivity;
      const y = (current.y - previous.y) / sensitivity;
      velocity.x = clamp(x / dt, -0.0038, 0.0038);
      velocity.y = clamp(y / dt, -0.0038, 0.0038);
      rotate(x, y);
    }

    function finishInteraction(previous, time, fling) {
      stage.classList.remove('is-dragging');
      if (dragging && fling && time - previous.time < 75 &&
          !reducedMotion.matches && Math.hypot(velocity.x, velocity.y) > 0.00015) {
        let last = performance.now();
        animation = (now) => {
          const elapsed = clamp(now - last, 0, 33);
          last = now;
          rotate(velocity.x * elapsed, velocity.y * elapsed);
          const damping = Math.exp(-elapsed / 105);
          velocity.x *= damping;
          velocity.y *= damping;
          return Math.hypot(velocity.x, velocity.y) > 0.00007;
        };
        requestDraw();
      }
      dragging = false;
    }

    on(stage, 'pointerdown', (event) => {
      if (event.pointerType === 'touch' || event.button !== 0 || !onGlobe(event.target)) return;
      beginInteraction();
      mouse = { id: event.pointerId, point: point(event, event.timeStamp) };
    });

    on(stage, 'pointermove', (event) => {
      if (event.pointerId !== mouse?.id) return;
      const next = point(event, event.timeStamp);
      if (!dragging && Math.hypot(next.x - mouse.point.x, next.y - mouse.point.y) < 3) return;
      if (!dragging) {
        startDrag();
        stage.setPointerCapture(event.pointerId);
      }
      moveGlobe(mouse.point, next);
      mouse.point = next;
    });

    function endMouse(event) {
      if (event.pointerId !== mouse?.id) return;
      finishInteraction(mouse.point, event.timeStamp, event.type === 'pointerup');
      mouse = null;
    }

    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) on(stage, type, endMouse);
    on(stage, 'pointerleave', (event) => {
      if (!dragging) endMouse(event);
    });

    const touchDistance = () => {
      const [a, b] = fingers.values();
      return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
    };

    // Handle touch events directly so WebKit doesn't need to recognize a
    // pointer drag before the globe starts following the finger.
    on(stage, 'touchstart', (event) => {
      if (!onGlobe(event.target) && !fingers.size) return;
      if (!fingers.size) beginInteraction();
      for (const finger of event.changedTouches) {
        if (fingers.size < 2) fingers.set(finger.identifier, point(finger, event.timeStamp));
      }
      if (fingers.size === 2 && !pinch) {
        pinch = { distance: touchDistance(), zoom: view.zoom };
        startDrag();
        if (event.cancelable) event.preventDefault();
      }
    }, { passive: false });

    on(stage, 'touchmove', (event) => {
      for (const finger of event.changedTouches) {
        const previous = fingers.get(finger.identifier);
        if (!previous) continue;
        const next = point(finger, event.timeStamp);
        if (previous.x === next.x && previous.y === next.y) continue;
        if (!dragging) startDrag();
        if (event.cancelable) event.preventDefault();
        fingers.set(finger.identifier, next);
        if (!pinch) moveGlobe(previous, next);
      }
      if (pinch) {
        view.zoom = clamp(pinch.zoom * touchDistance() / pinch.distance, 1, maxZoom);
        requestDraw();
      }
    }, { passive: false });

    function endTouch(event) {
      let last;
      for (const finger of event.changedTouches) {
        const previous = fingers.get(finger.identifier);
        if (!previous) continue;
        last = previous;
        fingers.delete(finger.identifier);
      }
      if (!last) return;
      const wasPinching = Boolean(pinch);
      if (wasPinching && fingers.size < 2) {
        pinch = null;
        velocity = { x: 0, y: 0 };
      }
      if (dragging && event.cancelable) event.preventDefault();
      if (!fingers.size) finishInteraction(last, event.timeStamp, event.type === 'touchend' && !wasPinching);
    }

    on(stage, 'touchend', endTouch, { passive: false });
    on(stage, 'touchcancel', endTouch);
    on(stage, 'click', (event) => {
      if (!suppressClick) return;
      suppressClick = false;
      if (event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
    }, { capture: true });
    on(stage, 'dragstart', (event) => event.preventDefault());

    const syncSize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      baseRadius = embedded && !compactLayout.matches
        ? Math.min(width, height) * .49
        : Math.min(width * .45, height * .445);
      if (compactLayout.matches && width && height) {
        let textWidth = this.clientWidth;
        if (heading) {
          const { paddingLeft, paddingRight } = getComputedStyle(heading);
          textWidth = heading.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
        }
        // Align the midpoint of the feathered edge (edge-mask.svg) to the text inset.
        const maskRadiusRatio = 206 / 241.958;
        baseRadius = Math.min(width * .49, height * .49, textWidth / (2 * maskRadiusRatio));
      }
      // Keep the viewport feather the same size while zooming the geography inside it.
      stage.style.setProperty('--globe-mask-size', `${baseRadius * 2}px`);
      layoutChanged = true;
      requestDraw();
    };
    const syncTheme = () => {
      this.toggleAttribute('data-globe-dark', document.documentElement.dataset.theme === 'dark');
    };

    const resize = new ResizeObserver(syncSize);
    const theme = new MutationObserver(syncTheme);
    resize.observe(stage);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    syncTheme();

    const loadDetail = () => import('./land-detail.js').then((module) => {
      if (events.signal.aborted) return;
      detailedCoast = module.detailedCoast;
      requestDraw();
    }).catch(() => {
      // The coarse coastline remains available if the optional detail fails to load.
    });
    const detailObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadDetail();
    }, { rootMargin: '200px 0px' }) : null;
    if (detailObserver) detailObserver.observe(stage);
    else loadDetail();

    this.cleanup = () => {
      events.abort();
      photoObserver?.disconnect();
      detailObserver?.disconnect();
      resize.disconnect();
      resetSheetGesture();
      theme.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(detailTimer);
      resetSheetExit();
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = previousOverflow;
      }
    };
  }
}

customElements.define('travel-map', TravelMap);
