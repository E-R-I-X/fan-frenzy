// Original drawings shown in the porthole and scenes (120 x 120 each).
// Static strings, so dangerouslySetInnerHTML is safe here.
const wheel =
  [0, 45, 90, 135, 180, 225, 270, 315]
    .map((a) => `<rect x="56" y="8" width="8" height="44" rx="4" fill="#a8652e" transform="rotate(${a} 60 60)"/>`)
    .join('') +
  '<circle cx="60" cy="60" r="30" fill="none" style="stroke-width:13"/><circle cx="60" cy="60" r="30" fill="none" style="stroke:#c47a3a;stroke-width:7"/><circle cx="60" cy="60" r="10" fill="#f2b43c"/>';
const coins =
  [86, 74, 62, 50]
    .map((y) => `<path d="M30 ${y}v8c0 5 13 9 30 9s30-4 30-9v-8" fill="#f2a900"/><ellipse cx="60" cy="${y}" rx="30" ry="9" fill="#ffd23f"/>`)
    .join('') + '<path class="h" d="M44 48c6-2 12-3 18-3"/>';

// A thick outlined stroke: dark outline underneath, colour on top.
const duo = (d: string, color: string, outer = 13, inner = 6) =>
  `<path d="${d}" fill="none" style="stroke-width:${outer}"/><path d="${d}" fill="none" style="stroke:${color};stroke-width:${inner}"/>`;
const sun =
  [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a} 60 60)">${duo('M60 9v13', '#ffd23f', 11, 5)}</g>`).join('') +
  '<circle cx="60" cy="60" r="27" fill="#ffb02e"/><circle class="n" cx="60" cy="60" r="17" fill="#ffd23f"/><path class="h" d="M44 52a18 18 0 0 1 10-10"/>';

// Drawings for the Avatar quiz: generic objects and elements, nothing taken from the show's own artwork.
const ELEMENTS: Record<string, string> = {
  teacup:
    '<ellipse cx="58" cy="100" rx="44" ry="9" fill="#e9dcc0"/><path d="M86 62c12-1 18 5 17 12s-8 12-19 10" fill="none" style="stroke-width:13"/><path d="M86 62c12-1 18 5 17 12s-8 12-19 10" fill="none" style="stroke:#fffaf0;stroke-width:6"/><path d="M26 58h62v8c0 20-13 32-31 32S26 86 26 66z" fill="#fffaf0"/><path d="M30 78h54" fill="none" style="stroke:#c8502a;stroke-width:5"/><ellipse cx="57" cy="58" rx="31" ry="8" fill="#c98a3c"/><path d="M46 44c-7-8 7-12 0-22M66 44c-7-8 7-12 0-22" fill="none" style="stroke:#9aa8b8;stroke-width:4"/>',
  flame:
    '<path d="M60 10c6 20 32 30 32 58a32 32 0 0 1-64 0c0-15 8-24 15-30 0 11 4 17 11 19-5-19 0-33 6-47z" fill="#ff8a3c"/><path d="M60 54c4 10 17 16 17 30a17 17 0 0 1-34 0c0-10 8-16 11-22 2 6 4 8 6 8 0-6-1-10 0-16z" fill="#ffd23f"/><path class="h" d="M41 72c0-8 4-15 9-19"/>',
  wave:
    '<path d="M8 98V80c10-34 40-56 70-48 18 5 28 22 22 34-5 9-18 10-22 2 8 0 12-8 6-14-10-8-28 0-34 18-4 12-2 20 4 26z" fill="#5aa9e6"/><path d="M8 94c14 6 26-6 40 0s26 6 40 0 18-4 24 0v12H8z" fill="#2f7fc4"/><path class="h" d="M28 72c8-16 22-27 38-28"/>',
  rock:
    '<path d="M10 100h100" fill="none" style="stroke-width:5"/><path d="M16 98l8-34 22-26 30-4 22 18 12 30-6 16z" fill="#a7a08f"/><path d="M46 38l8 26-28 2M54 64l22 10 26-6M76 74l-4 22" fill="none" style="stroke-width:3"/><path class="h" d="M32 60l14-17"/>',
  wind:
    duo('M14 44h58c12 0 18-8 16-16s-12-12-20-6', '#e8f4ff') +
    duo('M10 66h80c12 0 18 8 16 16s-12 12-20 6', '#e8f4ff') +
    duo('M26 88h34c8 0 12 5 10 10s-8 7-12 4', '#e8f4ff'),
  cloud:
    '<path d="M30 90c-12 0-20-8-20-17s8-16 19-15c0-15 12-25 27-23 6-10 18-14 30-8 10 5 14 15 12 24 10 1 17 9 17 19s-8 20-20 20z" fill="#fff"/><path d="M24 84c26 6 52 6 80-1" fill="none" style="stroke:#d6dfe8;stroke-width:5"/><path class="h" d="M40 52c2-6 7-10 13-11"/>',
  moon:
    '<path d="M70 12a48 48 0 1 0 38 76A40 40 0 0 1 70 12z" fill="#fff3c4"/><circle class="n" cx="42" cy="76" r="6" fill="#ecd99a"/><circle class="n" cx="56" cy="96" r="4" fill="#ecd99a"/><circle class="n" cx="30" cy="54" r="4" fill="#ecd99a"/><path d="M92 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffd23f"/>',
  sun,
  bolt: '<path d="M68 6L24 66h28l-12 48 48-64H62l16-44z" fill="#ffe14d"/><path class="h" d="M62 18L40 50"/>',
  boomerang: duo('M22 30L58 88L102 70', '#c98a3c', 24, 16) + '<path d="M30 42l8 6M44 64l8 4M74 80l4-8M88 74l3-8" fill="none" style="stroke:#7a4a1e;stroke-width:3"/>',
  cabbage:
    '<path d="M26 74c-14-6-16-24-6-33 9 6 13 20 11 33zM94 74c14-6 16-24 6-33-9 6-13 20-11 33z" fill="#6fbf4f"/><circle cx="60" cy="66" r="38" fill="#a6e07f"/><path d="M60 28c-15 12-15 64 0 76M60 28c15 12 15 64 0 76M30 52c10 10 50 10 60 0" fill="none" style="stroke:#4f9a3a;stroke-width:3"/><path class="h" d="M38 52a26 26 0 0 1 12-12"/>',
  lotus:
    '<ellipse cx="60" cy="94" rx="46" ry="11" fill="#5cbf7d"/><path d="M60 84c-6-24-22-38-44-38 0 24 18 38 44 38zM60 84c6-24 22-38 44-38 0 24-18 38-44 38z" fill="#ffb3cc"/><path d="M60 86c-18 2-36-6-46-18 18-4 36 2 46 18zM60 86c18 2 36-6 46-18-18-4-36 2-46 18z" fill="#ff9ec0"/><path d="M60 20c15 17 15 47 0 64-15-17-15-47 0-64z" fill="#ffe0ea"/><path class="h" d="M56 34c-4 8-5 18-3 28"/>',
  mountain:
    '<path d="M4 100l38-58 16 22 18-36 40 72z" fill="#7d8fb0"/><path d="M42 42l-9 14 6-2 4 4 5-7zM76 28l-7 13 5-2 4 3 6-1z" fill="#fff"/><path d="M2 100h116" fill="none" style="stroke-width:4"/>',
  scroll:
    '<rect x="28" y="24" width="64" height="72" fill="#f6e7c1"/><path d="M38 44h44M38 56h36M38 68h44M38 80h28" fill="none" style="stroke-width:3"/><rect x="18" y="14" width="84" height="14" rx="7" fill="#c98a3c"/><rect x="18" y="92" width="84" height="14" rx="7" fill="#c98a3c"/>',
  lantern:
    '<path d="M60 2v16M60 100v16" fill="none"/><path d="M60 102v14" fill="none" style="stroke:#c8502a;stroke-width:5"/><ellipse cx="60" cy="60" rx="37" ry="35" fill="#ff7a3c"/><ellipse class="n" cx="60" cy="62" rx="16" ry="18" fill="#ffd23f" opacity=".75"/><path d="M26 48q34 8 68 0M24 62q36 8 72 0M26 76q34 8 68 0" fill="none" style="stroke-width:2.5"/><rect x="42" y="16" width="36" height="10" rx="3" fill="#8a3a1c"/><rect x="44" y="94" width="32" height="10" rx="3" fill="#8a3a1c"/>',
  fan:
    '<path d="M60 100L4.6 68A64 64 0 0 1 115.4 68Z" fill="#f6e7c1"/><path d="M60 100L32 84A32 32 0 0 1 88 84Z" fill="#c8502a"/><path d="M60 100L18.9 51M60 100L38.1 39.9M60 100L60 36M60 100L81.9 39.9M60 100L101.1 51" fill="none" style="stroke-width:2.5"/><circle cx="60" cy="100" r="7" fill="#8a3a1c"/>',
  sword:
    '<path d="M44 82L92 20q10-4 8 8L56 92z" fill="#dfe6ee"/><path class="h" d="M56 76l32-42"/>' + duo('M34 74l26 22', '#c98a3c', 13, 6) + duo('M40 92L22 110', '#8a3a1c', 13, 6),
  paw:
    '<ellipse cx="60" cy="80" rx="25" ry="21" fill="#c98a5c"/><ellipse cx="28" cy="52" rx="10" ry="13" fill="#c98a5c" transform="rotate(-25 28 52)"/><ellipse cx="47" cy="34" rx="10" ry="13" fill="#c98a5c" transform="rotate(-8 47 34)"/><ellipse cx="73" cy="34" rx="10" ry="13" fill="#c98a5c" transform="rotate(8 73 34)"/><ellipse cx="92" cy="52" rx="10" ry="13" fill="#c98a5c" transform="rotate(25 92 52)"/>',
};

const snowflake = [0, 60, 120]
  .map((a) => `<g transform="rotate(${a} 60 60)">${duo('M60 10v100', '#bfe3ff', 11, 5)}${duo('M60 30l-12-12M60 30l12-12M60 90l-12 12M60 90l12 12', '#bfe3ff', 9, 3)}</g>`)
  .join('');

// Drawings for Attack on Titan, The Vampire Diaries and Barbie: generic everyday and fairy-tale objects only.
const MORE: Record<string, string> = {
  wall:
    '<path d="M10 22h18v14H10zM40 22h18v14H40zM70 22h18v14H70zM96 22h14v14H96z" fill="#c9bfae"/><rect x="10" y="34" width="100" height="72" fill="#c9bfae"/><path d="M10 52h100M10 70h100M10 88h100M34 34v18M64 34v18M94 34v18M22 52v18M50 52v18M80 52v18M34 70v18M64 70v18M94 70v18M22 88v18M50 88v18M80 88v18" fill="none" style="stroke-width:2.5"/>',
  key:
    duo('M52 60L98 106', '#e8b74a', 16, 9) + duo('M84 92l10-10M72 80l9-9', '#e8b74a', 12, 6) + '<circle cx="38" cy="44" r="24" fill="#e8b74a"/><circle cx="38" cy="44" r="9" fill="#fff8e6"/><path class="h" d="M24 34a16 16 0 0 1 10-8"/>',
  potato:
    '<path d="M20 66c-4-22 14-38 40-40 24-2 42 12 40 32s-16 36-42 36-34-10-38-28z" fill="#d9a85b"/><circle class="n" cx="44" cy="52" r="3" fill="#8a5a2b"/><circle class="n" cx="72" cy="46" r="3" fill="#8a5a2b"/><circle class="n" cx="82" cy="72" r="3" fill="#8a5a2b"/><circle class="n" cx="52" cy="82" r="3" fill="#8a5a2b"/><path class="h" d="M34 46c4-6 10-10 18-12"/><path d="M48 20c-4-6 4-8 0-14M64 20c-4-6 4-8 0-14" fill="none" style="stroke:#9aa8b8;stroke-width:3.5"/>',
  scarf:
    '<path d="M54 56l-12 48 16 3 8-50z" fill="#d6342c"/><path d="M66 56l10 46 15-5-13-44z" fill="#b8261f"/><path d="M44 104l-2 9M50 105l-1 9M56 106l0 8M80 101l2 9M86 99l3 8" fill="none" style="stroke-width:2.5"/>' + duo('M20 42a40 18 0 1 0 80 0a40 18 0 1 0-80 0', '#d6342c', 22, 14) + '<path class="h" d="M32 34c14-6 40-7 56-2"/>',
  horse: duo('M34 22v40a26 26 0 0 0 52 0V22', '#a9b3bd', 24, 15) + '<circle class="n" cx="34" cy="36" r="3" fill="#5a6470"/><circle class="n" cx="34" cy="54" r="3" fill="#5a6470"/><circle class="n" cx="86" cy="36" r="3" fill="#5a6470"/><circle class="n" cx="86" cy="54" r="3" fill="#5a6470"/><circle class="n" cx="48" cy="82" r="3" fill="#5a6470"/><circle class="n" cx="72" cy="82" r="3" fill="#5a6470"/>',
  bird:
    '<path d="M28 76L8 88l22 2z" fill="#3b4a66"/><path d="M50 92v14M64 92v14" fill="none"/><ellipse cx="56" cy="68" rx="34" ry="26" fill="#55698f"/><circle cx="84" cy="46" r="19" fill="#55698f"/><path d="M100 42l16 6-16 7z" fill="#ffb02e"/><circle class="n" cx="89" cy="42" r="4" fill="#fff"/><circle class="n" cx="90" cy="42" r="2" fill="#111"/><path d="M34 62c10-16 32-18 42-6-6 16-28 22-42 6z" fill="#3b4a66"/>',
  map:
    '<path d="M12 30l30-10 36 10 30-10v70l-30 10-36-10-30 10z" fill="#f1e2b8"/><path d="M42 20v70M78 30v70" fill="none" style="stroke-width:2.5"/><path d="M22 72c10-10 20 6 30-6s20-2 28-14" fill="none" style="stroke:#c8502a;stroke-width:3;stroke-dasharray:5 5"/><path d="M84 44l9 9M93 44l-9 9" fill="none" style="stroke:#c8502a;stroke-width:4"/>',
  tree:
    '<path d="M14 106h92" fill="none" style="stroke-width:4"/><rect x="52" y="68" width="16" height="38" fill="#8a5a2b"/><circle cx="60" cy="48" r="36" fill="#5cbf7d"/><circle class="n" cx="44" cy="40" r="9" fill="#86dca0"/><circle class="n" cx="74" cy="58" r="6" fill="#86dca0"/>',
  house:
    '<rect x="78" y="24" width="12" height="22" fill="#8a5a2b"/><rect x="26" y="54" width="68" height="52" fill="#f1e2b8"/><path d="M14 60L60 20l46 40z" fill="#c8502a"/><rect x="50" y="76" width="20" height="30" fill="#8a5a2b"/><rect x="32" y="64" width="14" height="14" fill="#8fd3ff"/><rect x="74" y="64" width="14" height="14" fill="#8fd3ff"/>',
  gem:
    '<path d="M30 38h60l18 20-48 52-48-52z" fill="#8fe3ff"/><path d="M12 58h96M30 38l14 20 16-20 16 20 14-20M44 58l16 52 16-52" fill="none" style="stroke-width:2.5"/><path class="h" d="M34 50l6-6"/>',
  hourglass:
    '<path d="M34 20h52c0 24-20 30-20 40s20 16 20 40H34c0-24 20-30 20-40S34 44 34 20z" fill="#e9f4fb"/><path class="n" d="M42 32h36c-4 12-14 16-18 22-4-6-14-10-18-22z" fill="#f2c46d"/><path class="n" d="M40 98c2-12 14-18 20-18s18 6 20 18z" fill="#f2c46d"/><rect x="24" y="10" width="72" height="12" rx="3" fill="#8a5a2b"/><rect x="24" y="98" width="72" height="12" rx="3" fill="#8a5a2b"/>',
  shield:
    '<path d="M60 10l42 14v30c0 28-18 46-42 56-24-10-42-28-42-56V24z" fill="#9aa8b8"/><path class="n" d="M60 22l30 10v22c0 20-14 34-30 42z" fill="#c3ccd6"/><path class="h" d="M32 34v22"/>',
  ring:
    '<ellipse cx="60" cy="74" rx="34" ry="30" fill="none" style="stroke-width:15"/><ellipse cx="60" cy="74" rx="34" ry="30" fill="none" style="stroke:#e8b74a;stroke-width:8"/><path d="M42 30l18-22 18 22-18 18z" fill="#3c6fd1"/><path class="h" d="M53 22l7-8"/>',
  goblet:
    '<ellipse cx="60" cy="100" rx="28" ry="8" fill="#b9c3cd"/><rect x="55" y="58" width="10" height="38" fill="#b9c3cd"/><path d="M28 14h64c0 32-14 48-32 48S28 46 28 14z" fill="#b9c3cd"/><path class="n" d="M33 24h54c-2 18-10 30-27 30S35 42 33 24z" fill="#a8243a"/><path class="h" d="M38 30c2 8 6 14 12 17"/>',
  sprig:
    '<path d="M60 112C58 80 62 50 60 18" fill="none" style="stroke:#3d7a3a;stroke-width:5"/><path d="M60 92c-20-2-30-14-30-26 16 0 28 10 30 26zM60 72c20-2 30-14 30-26-16 0-28 10-30 26zM60 52c-16-2-24-10-24-20 13 0 22 8 24 20z" fill="#5cbf7d"/><circle cx="60" cy="16" r="7" fill="#9b6bd6"/><circle cx="49" cy="25" r="6" fill="#9b6bd6"/><circle cx="71" cy="25" r="6" fill="#9b6bd6"/>',
  stake: '<path d="M52 8h16l6 72-14 34-14-34z" fill="#c98a5c"/><path d="M58 18v58M63 26v44" fill="none" style="stroke:#8a5a2b;stroke-width:2.5"/><path class="h" d="M55 16v40"/>',
  candle:
    '<ellipse cx="60" cy="108" rx="32" ry="7" fill="#c8a96a"/><rect x="44" y="50" width="32" height="58" rx="4" fill="#fff4d6"/><path d="M60 50v-8" fill="none" style="stroke-width:3"/><path d="M60 10c9 11 13 17 13 24a13 13 0 0 1-26 0c0-7 4-13 13-24z" fill="#ffb02e"/><path class="n" d="M60 22c4 6 6 9 6 13a6 6 0 0 1-12 0c0-4 2-7 6-13z" fill="#ffe14d"/><path d="M50 60c4 4 2 12 8 12" fill="none" style="stroke:#e9d9b0;stroke-width:4"/>',
  car:
    '<path d="M8 84V70c0-6 4-10 10-10h16l14-20h30l16 20h12c6 0 10 4 10 10v14z" fill="#3c6fd1"/><path class="n" d="M52 46h24l12 14H42z" fill="#bfe3ff"/><circle cx="32" cy="86" r="13" fill="#2b2b2b"/><circle cx="88" cy="86" r="13" fill="#2b2b2b"/><circle class="n" cx="32" cy="86" r="4" fill="#ccc"/><circle class="n" cx="88" cy="86" r="4" fill="#ccc"/>',
  mirror:
    '<rect x="54" y="78" width="12" height="36" rx="5" fill="#c98a3c"/><ellipse cx="60" cy="46" rx="33" ry="38" fill="#c98a3c"/><ellipse cx="60" cy="46" rx="24" ry="29" fill="#cfefff"/><path class="h" d="M46 32c4-8 10-12 16-12"/>',
  castle:
    '<path d="M10 46l13-28 13 28zM84 46l13-28 13 28z" fill="#c86bd6"/><rect x="12" y="44" width="22" height="62" fill="#f6c6dc"/><rect x="86" y="44" width="22" height="62" fill="#f6c6dc"/><path d="M45 34l15-26 15 26z" fill="#c86bd6"/><rect x="30" y="60" width="60" height="46" fill="#f6c6dc"/><rect x="48" y="32" width="24" height="30" fill="#f6c6dc"/><path d="M50 106V88a10 10 0 0 1 20 0v18z" fill="#8a5a8f"/><rect class="n" x="18" y="60" width="10" height="13" rx="5" fill="#8a5a8f"/><rect class="n" x="92" y="60" width="10" height="13" rx="5" fill="#8a5a8f"/><rect class="n" x="55" y="40" width="10" height="13" rx="5" fill="#8a5a8f"/>',
  wand:
    duo('M28 104L68 56', '#f6c6dc', 12, 6) +
    '<path d="M80 12l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#ffd23f"/><path class="n" d="M26 38l4 8 8 4-8 4-4 8-4-8-8-4 8-4zM100 80l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#ff8fc0"/>',
  slipper:
    '<path d="M50 66C46 40 56 24 70 12M56 66c4-24 16-36 34-44" fill="none" style="stroke:#ff6fa5;stroke-width:4"/><path d="M12 86c0-14 14-22 30-20l32 4c16 2 32 6 34 16 2 10-8 16-26 16H28c-8 0-16-6-16-16z" fill="#ffb3cc"/><path class="n" d="M28 76c12-5 28-5 40 2" fill="#e88aac"/>',
  unicorn:
    '<path d="M38 30c-12 6-18 22-12 40M82 30c12 6 18 22 12 40" fill="none" style="stroke:#c86bd6;stroke-width:9"/><path d="M42 34l-10-20 18 10zM78 34l10-20-18 10z" fill="#fff"/><path d="M30 56c0-18 14-30 30-30s30 12 30 30v20c0 18-12 30-30 30S30 94 30 76z" fill="#fff"/><path d="M60 2l8 28H52z" fill="#ffd23f"/><ellipse cx="60" cy="90" rx="22" ry="13" fill="#ffd6e7"/><circle class="n" cx="52" cy="90" r="2.5" fill="#c86b8a"/><circle class="n" cx="68" cy="90" r="2.5" fill="#c86b8a"/><circle class="n" cx="47" cy="62" r="4.5" fill="#2b2b2b"/><circle class="n" cx="73" cy="62" r="4.5" fill="#2b2b2b"/>',
  dragon:
    '<path d="M30 92c-12 6-20 4-22-4 8 2 14 0 20-8z" fill="#7fcf6a"/><path d="M34 60c-18-10-24-28-18-36 10 6 22 10 28 24z" fill="#5aa84f"/><ellipse cx="58" cy="78" rx="30" ry="27" fill="#7fcf6a"/><ellipse class="n" cx="60" cy="86" rx="17" ry="16" fill="#e9f7c8"/><path d="M56 22l-4-14 11 9zM72 20l2-13 7 11z" fill="#ffd23f"/><circle cx="66" cy="42" r="22" fill="#7fcf6a"/><ellipse cx="84" cy="48" rx="14" ry="10" fill="#7fcf6a"/><circle class="n" cx="66" cy="36" r="4" fill="#2b2b2b"/><circle class="n" cx="90" cy="46" r="2" fill="#2b2b2b"/>',
  tail:
    '<path d="M60 80c-10 0-28 8-40 26 16 2 30-2 40-12 10 10 24 14 40 12-12-18-30-26-40-26z" fill="#2fa8c2"/><path d="M46 12h28c4 24 2 44-6 60l-8 12-8-12C44 56 42 36 46 12z" fill="#3ec7b6"/><path d="M50 30c6 4 14 4 20 0M50 46c6 4 14 4 20 0M52 62c6 4 12 4 16 0" fill="none" style="stroke:#1f8a8a;stroke-width:2.5"/>',
  butterfly:
    '<path d="M58 56C44 24 16 18 12 34c-4 16 16 26 46 22zM62 56c14-32 42-38 46-22 4 16-16 26-46 22z" fill="#ff8fc0"/><path d="M58 62c-24 0-40 10-36 24 4 12 24 8 36-18zM62 62c24 0 40 10 36 24-4 12-24 8-36-18z" fill="#c86bd6"/><circle class="n" cx="32" cy="38" r="5" fill="#fff"/><circle class="n" cx="88" cy="38" r="5" fill="#fff"/><path d="M58 40c-4-10-10-16-16-18M62 40c4-10 10-16 16-18" fill="none" style="stroke-width:2.5"/><rect x="55" y="40" width="10" height="46" rx="5" fill="#5a3a5f"/>',
  brush:
    duo('M24 106L76 44', '#c98a5c', 14, 8) + '<path d="M72 36l14 12-6 7-14-12z" fill="#b9c3cd"/><path d="M80 30c6-8 18-16 28-16 0 9-8 21-18 26z" fill="#ff6fa5"/>',
  dress:
    '<path d="M48 42h24l32 62c-12 7-21 1-26 0-7 6-16 6-22 0-6 6-15 6-22 0-5 1-14 7-26 0z" fill="#ff8fc0"/><path d="M44 16c8 7 12 7 16 2 4 5 8 5 16-2l-4 26H48z" fill="#ff8fc0"/><path d="M46 42h28" fill="none" style="stroke:#c86bd6;stroke-width:6"/><path class="h" d="M44 60l-14 32"/><circle class="n" cx="62" cy="70" r="3" fill="#fff"/><circle class="n" cx="74" cy="88" r="3" fill="#fff"/><circle class="n" cx="48" cy="86" r="3" fill="#fff"/>',
  flower:
    '<circle cx="60" cy="32" r="17" fill="#ff8fc0"/><circle cx="87" cy="51" r="17" fill="#ff8fc0"/><circle cx="77" cy="82" r="17" fill="#ff8fc0"/><circle cx="43" cy="82" r="17" fill="#ff8fc0"/><circle cx="33" cy="51" r="17" fill="#ff8fc0"/><circle cx="60" cy="59" r="15" fill="#ffd23f"/>',
  cat:
    '<path d="M26 40l6-28 22 18h12l22-18 6 28c6 10 8 20 8 30 0 22-18 38-42 38S18 92 18 70c0-10 2-20 8-30z" fill="#ffb067"/><path class="n" d="M32 22l2 14 10-6zM88 22l-2 14-10-6z" fill="#ffd6e7"/><ellipse class="n" cx="46" cy="66" rx="5" ry="7" fill="#2b2b2b"/><ellipse class="n" cx="74" cy="66" rx="5" ry="7" fill="#2b2b2b"/><path d="M56 78h8l-4 5z" fill="#ff6f8a"/><path d="M14 78l24 2M14 90l24-5M106 78l-24 2M106 90l-24-5" fill="none" style="stroke-width:2"/>',
  snowflake,
  balloon:
    '<path d="M46 90l2 10M74 90l-2 10" fill="none" style="stroke-width:2.5"/><rect x="46" y="100" width="28" height="15" rx="3" fill="#c98a5c"/><path d="M60 6c26 0 42 18 42 40 0 18-16 32-26 44H44C34 78 18 64 18 46 18 24 34 6 60 6z" fill="#ff6f6f"/><path class="n" d="M60 8c-9 10-13 24-13 38s5 30 13 42c8-12 13-28 13-42S69 18 60 8z" fill="#ffd23f"/>',
  skate:
    '<path d="M16 106h92c-2 5-6 8-11 8H24c-4 0-8-3-8-8z" fill="#b9c3cd"/><path d="M34 92v14M96 92v14" fill="none" style="stroke-width:4"/><path d="M30 14h30v46l34 12c8 3 12 8 12 14v8H24V20c0-3 3-6 6-6z" fill="#fff"/><path d="M38 26h14M38 36h14M38 46h14" fill="none" style="stroke:#c86bd6;stroke-width:3"/>',
};


// Drawings for the Nickelodeon-era shows and Miraculous: generic objects only, nothing from the shows' own artwork.
const TV: Record<string, string> = {
  banana:
    '<path d="M28 18l8-2 2 12-8 2z" fill="#8b5a2b"/><path d="M30 28c-4 40 26 70 74 64-8 12-24 18-42 16-30-4-48-38-40-80z" fill="#ffe14d"/><path d="M34 34c0 30 22 54 60 56" fill="none" style="stroke:#e0b21a;stroke-width:3"/><path class="h" d="M30 50c2 20 12 36 28 46"/>',
  bucket:
    '<path d="M26 42q34-40 68 0" fill="none" style="stroke-width:5"/><path d="M22 42h76l-10 60H32z" fill="#8fd3ff"/><ellipse cx="60" cy="42" rx="38" ry="9" fill="#2f7fc4"/><path d="M27 64h66" fill="none" style="stroke:#fff;stroke-width:4"/><path class="h" d="M36 56l5 38"/>',
  cape:
    '<path d="M40 24h40l22 78q-10 8-21 0-10 8-21 0-10 8-21 0-10 8-21 0z" fill="#e23b2e"/><path d="M60 32v64" fill="none" style="stroke:#a8231a;stroke-width:3"/><path class="h" d="M50 38l-12 52"/><path d="M34 20q26 14 52 0l-4 12q-22 9-44 0z" fill="#ffd23f"/>',
  cheese:
    '<path d="M12 70L96 30l12 40z" fill="#ffe680"/><rect x="12" y="70" width="96" height="30" fill="#ffd23f"/><g class="n" fill="#e0a800"><circle cx="34" cy="84" r="6"/><circle cx="62" cy="91" r="4"/><circle cx="86" cy="81" r="5"/><ellipse cx="72" cy="56" rx="7" ry="3"/><ellipse cx="50" cy="64" rx="5" ry="2.2"/></g>',
  coconut:
    '<path d="M70 52L96 8" fill="none" style="stroke-width:9"/><path d="M70 52L96 8" fill="none" style="stroke:#ff6b5b;stroke-width:4"/><path d="M18 56a42 42 0 0 0 84 0z" fill="#8b5a2b"/><path d="M30 74q10 10 24 12M66 88q14-4 22-14" fill="none" style="stroke:#5e3a1a;stroke-width:3"/><ellipse cx="60" cy="56" rx="42" ry="12" fill="#fffaf0"/><ellipse class="n" cx="60" cy="56" rx="32" ry="7" fill="#efe9d8"/>',
  cupcake:
    '<path d="M30 68h60l-8 36H38z" fill="#ff8fc0"/><path d="M44 68l3 36M56 68l1 36M68 68l-1 36M80 68l-3 36" fill="none" style="stroke-width:2.5"/><path d="M26 70c-10-14 4-28 16-24 0-14 14-22 26-16 10-8 26 0 24 14 12 2 14 18 2 26z" fill="#fff4f8"/><g fill="#2fd8a6"><rect class="n" x="38" y="56" width="8" height="3" rx="1.5" transform="rotate(25 42 57)"/><rect class="n" x="70" y="50" width="8" height="3" rx="1.5" transform="rotate(-20 74 51)"/></g><g fill="#ffd23f"><rect class="n" x="54" y="60" width="8" height="3" rx="1.5" transform="rotate(-35 58 61)"/><rect class="n" x="80" y="62" width="8" height="3" rx="1.5" transform="rotate(30 84 63)"/></g><path d="M62 22q4-10 12-12" fill="none"/><circle cx="62" cy="28" r="8" fill="#e23b2e"/>',
  feather:
    '<path d="M60 116V70" fill="none" style="stroke-width:4"/><path d="M60 8c24 18 32 48 18 72-6 10-12 16-18 24-6-8-12-14-18-24-14-24-6-54 18-72z" fill="#2fb5a8"/><path d="M60 20v62M60 36l-14-8M60 36l14-8M60 70l-14 6M60 70l14 6" fill="none" style="stroke:#1f7f76;stroke-width:2.5"/><ellipse cx="60" cy="52" rx="13" ry="16" fill="#2f5fb3"/><ellipse class="n" cx="60" cy="54" rx="6" ry="8" fill="#ffd23f"/>',
  flute:
    '<g transform="rotate(-35 60 60)"><rect x="6" y="52" width="108" height="16" rx="8" fill="#ff8a3c"/><rect x="20" y="52" width="7" height="16" fill="#fff4e6"/><rect x="96" y="52" width="7" height="16" fill="#fff4e6"/><g class="n" fill="#2b1630"><circle cx="42" cy="60" r="3"/><circle cx="55" cy="60" r="3"/><circle cx="68" cy="60" r="3"/><circle cx="81" cy="60" r="3"/></g><path class="h" d="M32 56h58"/></g>',
  gamepad:
    '<path d="M32 40h56c14 0 22 12 24 30 2 16-6 26-16 26-8 0-12-6-18-14H42c-6 8-10 14-18 14-10 0-18-10-16-26 2-18 10-30 24-30z" fill="#7b5cff"/><path d="M30 58h8v-8h8v8h8v8h-8v8h-8v-8h-8z" fill="#2b1f4f" style="stroke-width:2"/><g style="stroke-width:2.5"><circle cx="84" cy="52" r="5" fill="#ff6b5b"/><circle cx="94" cy="62" r="5" fill="#ffd23f"/><circle cx="74" cy="62" r="5" fill="#2fd8a6"/><circle cx="84" cy="72" r="5" fill="#8fd3ff"/></g><path class="h" d="M24 52c2-4 5-6 9-7"/>',
  heart:
    '<path d="M60 104C20 76 8 54 12 38c4-16 22-24 36-16 5 3 9 7 12 12 3-5 7-9 12-12 14-8 32 0 36 16 4 16-8 38-48 66z" fill="#ff5c8a"/><path class="h" d="M26 42c2-8 10-12 18-10"/>',
  macaron:
    '<ellipse cx="60" cy="80" rx="42" ry="16" fill="#ff8fb8"/><rect x="22" y="58" width="76" height="18" rx="9" fill="#fff4e6"/><ellipse cx="60" cy="52" rx="42" ry="18" fill="#ffb3d1"/><path class="h" d="M36 46c6-6 16-9 26-9"/>',
  mask:
    '<path d="M8 50c16-12 36-12 52 2 16-14 36-14 52-2-2 24-14 34-28 34-10 0-17-8-24-14-7 6-14 14-24 14-14 0-26-10-28-34z" fill="#5b3fd0"/><ellipse cx="36" cy="60" rx="11" ry="8" fill="#fff"/><ellipse cx="84" cy="60" rx="11" ry="8" fill="#fff"/><path class="h" d="M18 52c6-4 12-6 18-6"/><path d="M8 50L2 42M112 50l6-8" fill="none"/>',
  pizza:
    '<path d="M60 108L18 30q42-18 84 0z" fill="#ffd36b"/><path d="M18 30q42-18 84 0l-6 12q-36-14-72 0z" fill="#d9893a"/><g style="stroke-width:2.5" fill="#e23b2e"><circle cx="50" cy="54" r="8"/><circle cx="73" cy="60" r="7"/><circle cx="60" cy="82" r="6"/></g><path d="M44 72q-2 8 2 12M82 50q2 6 0 10" fill="none" style="stroke:#fff4d6;stroke-width:3"/>',
  plane:
    '<path d="M52 56L32 20h13l30 36z" fill="#c9d6df"/><path d="M52 64L32 100h13l30-36z" fill="#c9d6df"/><path d="M18 56L8 36h9l14 20z" fill="#ff6b5b"/><rect x="12" y="52" width="98" height="16" rx="8" fill="#fff"/><g class="n" fill="#2f7fc4"><circle cx="70" cy="60" r="2.6"/><circle cx="80" cy="60" r="2.6"/><circle cx="90" cy="60" r="2.6"/><path d="M98 55h6a5 5 0 0 1 0 10h-6z"/></g>',
  scissors:
    '<path d="M56 62L100 14l8 6-46 46z" fill="#dfe6ee"/><path d="M56 66L108 44l3 9-50 20z" fill="#c9d6df"/><g fill="none"><circle cx="32" cy="80" r="15" style="stroke-width:12"/><circle cx="32" cy="80" r="15" style="stroke:#ff6b5b;stroke-width:5.5"/><circle cx="58" cy="98" r="13" style="stroke-width:12"/><circle cx="58" cy="98" r="13" style="stroke:#ff6b5b;stroke-width:5.5"/><path d="M43 70l15-6M60 85l2-15" style="stroke-width:8"/></g><circle cx="60" cy="66" r="4.5" fill="#8f97a3"/>',
  star:
    '<path d="M60 8l15 31 34 5-25 23 6 34-30-16-30 16 6-34-25-23 34-5z" fill="#ffd23f"/><path class="h" d="M50 40l9-18"/>',
  tower:
    '<path d="M57 4h6l3 28h4v6h-3l6 26h5v6h-4l16 42H72q-2-18-12-18t-12 18H26l16-42h-4v-6h5l6-26h-3v-6h4z" fill="#b08a6a"/><path d="M52 44l16 14M68 44l-16 14M46 78l28 14M74 78l-28 14" fill="none" style="stroke-width:2"/><path d="M10 106h100" fill="none" style="stroke-width:4"/>',
  train:
    '<g class="n" fill="#fff" opacity=".9"><circle cx="28" cy="16" r="7"/><circle cx="40" cy="10" r="5"/></g><rect x="22" y="24" width="12" height="20" fill="#22313f"/><rect x="14" y="44" width="62" height="40" rx="6" fill="#ff6b5b"/><rect x="74" y="28" width="34" height="56" rx="6" fill="#ff6b5b"/><rect x="81" y="36" width="20" height="16" rx="3" fill="#bfefff"/><path d="M14 60h62" fill="none" style="stroke:#ffd23f;stroke-width:4"/><path d="M6 86h108" fill="none" style="stroke-width:5"/><g fill="#22313f"><circle cx="32" cy="90" r="10"/><circle cx="58" cy="90" r="10"/><circle cx="92" cy="90" r="10"/></g><g class="n" fill="#c9d6df"><circle cx="32" cy="90" r="4"/><circle cx="58" cy="90" r="4"/><circle cx="92" cy="90" r="4"/></g>',
  yoyo:
    '<path d="M60 4v32" fill="none" style="stroke-width:3"/><circle cx="60" cy="6" r="5" fill="#fff"/><circle cx="60" cy="72" r="38" fill="#2fb5e8"/><circle cx="60" cy="72" r="25" fill="#ffd23f"/><circle cx="60" cy="72" r="8" fill="#fff"/><path class="h" d="M32 58a30 30 0 0 1 14-14"/>',
};


// Football drawings: generic kit only, no club or competition designs.
const FOOTBALL: Record<string, string> = {
  hoopball:
    '<circle cx="60" cy="60" r="47" fill="#ff8a3d"/><path d="M13 60h94M60 13v94M27 27q27 33 0 66M93 27q-27 33 0 66" fill="none"/>',
  ball:
    '<circle cx="60" cy="60" r="47" fill="#fff"/><path d="M60.0 47.0L60.0 26.9M72.4 56.0L91.5 49.8M67.6 70.5L79.5 86.8M52.4 70.5L40.5 86.8M47.6 56.0L28.5 49.8" fill="none" style="stroke-width:2.5"/><path d="M60.0 47.0L72.4 56.0L67.6 70.5L52.4 70.5L47.6 56.0z" fill="#1b1b1f"/><path d="M74.4 40.2L71.3 30.7L79.4 24.8L87.5 30.7L84.4 40.2zM83.3 67.6L91.4 61.7L99.5 67.6L96.4 77.1L86.4 77.1zM60.0 84.5L68.1 90.4L65.0 99.9L55.0 99.9L51.9 90.4zM36.7 67.6L33.6 77.1L23.6 77.1L20.5 67.6L28.6 61.7zM45.6 40.2L35.6 40.2L32.5 30.7L40.6 24.8L48.7 30.7z" fill="#1b1b1f" style="stroke-width:2.5"/><path class="h" d="M30 40a36 36 0 0 1 16-14"/>',
  cleat:
    '<path d="M20 36h24l8 18c12 2 30 4 44 10 10 4 14 10 12 16-1 4-4 6-8 6H22c-6 0-8-4-8-8V44c0-5 3-8 6-8z" fill="#ff6b5b"/><path d="M14 80h96" fill="none"/><path d="M48 58l6-6M56 60l6-6M64 62l6-6" fill="none" style="stroke:#fff;stroke-width:3"/><path d="M24 60h18M24 68h22" fill="none" style="stroke:#fff;stroke-width:4"/><g fill="#22313f"><rect x="24" y="86" width="7" height="9" rx="2"/><rect x="44" y="86" width="7" height="9" rx="2"/><rect x="72" y="86" width="7" height="9" rx="2"/><rect x="92" y="86" width="7" height="9" rx="2"/></g>',
  tactics:
    '<rect x="22" y="16" width="76" height="94" rx="8" fill="#2fb36a"/><rect x="44" y="8" width="32" height="14" rx="4" fill="#c9d6df"/><g fill="none" style="stroke:#fff;stroke-width:4"><path d="M34 40l12 12M46 40l-12 12"/><circle cx="80" cy="90" r="7"/><path d="M42 60q10 26 30 26" style="stroke:#fff;stroke-width:3;stroke-dasharray:5 5"/><path d="M66 82l7 4-6 6" style="stroke:#fff;stroke-width:3"/><path d="M30 76h22M60 30h28" style="stroke:#fff;stroke-width:2;opacity:.6"/></g>',
  gloves:
    '<path d="M40 104V70c-8-6-12-16-10-24l4-22c1-5 9-5 9 1l-1 20 3-32c1-6 10-6 10 0l-1 32 4-34c1-6 10-6 10 0l-1 34 4-28c1-6 10-5 10 1l-3 30 6-10c3-5 11-2 9 4L86 72v32z" fill="#ffd23f"/><rect x="36" y="100" width="54" height="14" rx="4" fill="#2f7fc4"/><path d="M48 74h28" fill="none" style="stroke:#e0a800;stroke-width:3"/>',
  net:
    '<path d="M20 38v62M32 38v62M44 38v62M56 38v62M68 38v62M80 38v62M92 38v62M104 38v62M14 50h92M14 62h92M14 74h92M14 86h92" fill="none" style="stroke:#9aa4b2;stroke-width:1.5"/><path d="M10 104V30h100v74" fill="none" style="stroke-width:7"/><path d="M10 104V30h100v74" fill="none" style="stroke:#fff;stroke-width:3"/><path d="M2 106h116" fill="none" style="stroke:#2fb36a;stroke-width:5"/>',
  bigcup:
    '<path d="M40 22c-24 0-30 30-6 36M80 22c24 0 30 30 6 36" fill="none" style="stroke-width:11"/><path d="M40 22c-24 0-30 30-6 36M80 22c24 0 30 30 6 36" fill="none" style="stroke:#e6ebf2;stroke-width:5"/><path d="M38 12h44v28c0 18-10 30-22 30S38 58 38 40z" fill="#e6ebf2"/><path d="M54 70h12v14H54z" fill="#c9d1db"/><path d="M40 84h40l6 18H34z" fill="#c9d1db"/><path class="h" d="M46 20v20"/>',
  medal:
    '<path d="M36 8h18l12 40H48zM84 8H66L54 48h18z" fill="#2f7fc4"/><path d="M48 8h6l12 40h-6z" fill="#ff6b5b" class="n"/><circle cx="60" cy="78" r="28" fill="#dfe6ee"/><circle cx="60" cy="78" r="18" fill="#c9d1db"/><path d="M60 66l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" style="stroke-width:2"/>',
  stadium:
    '<path d="M18 50V20M102 50V20" fill="none" style="stroke-width:4"/><rect x="10" y="12" width="16" height="10" rx="2" fill="#fff6c4"/><rect x="94" y="12" width="16" height="10" rx="2" fill="#fff6c4"/><path d="M6 68c0-14 24-24 54-24s54 10 54 24v22c0 10-24 18-54 18S6 100 6 90z" fill="#8a96a8"/><ellipse cx="60" cy="74" rx="40" ry="14" fill="#2fb36a"/><path d="M60 60v28M28 74h64" fill="none" style="stroke:#fff;stroke-width:2"/><ellipse cx="60" cy="74" rx="8" ry="3" fill="none" style="stroke:#fff;stroke-width:2"/>',
  shirt:
    '<path d="M38 14l22 8 22-8 26 16-12 20-12-6v64H36V44l-12 6-12-20z" fill="#2f7fc4"/><path d="M48 18q12 12 24 0" fill="none" style="stroke:#fff;stroke-width:4"/><path d="M12 30l12 20M108 30l-12 20" fill="none" style="stroke:#fff;stroke-width:4"/><path d="M52 52h16v36H52z" fill="#fff" class="n" opacity=".85"/>',
  globe:
    '<circle cx="60" cy="60" r="46" fill="#5ab0f0"/><path d="M34 34c10-6 20 0 18 8s-12 6-10 16-10 14-16 6-4-24 8-30zM66 26c14 0 26 8 30 22-6 4-12-2-18 4s2 16-6 20-14-8-12-18 0-28 6-28zM58 86c6-4 16 0 18 8-6 6-14 6-20 2z" fill="#2fb36a" style="stroke-width:2.5"/><ellipse cx="60" cy="60" rx="20" ry="46" fill="none" style="stroke:#fff;stroke-width:2;opacity:.6"/><path d="M14 60h92" fill="none" style="stroke:#fff;stroke-width:2;opacity:.6"/>',
  card:
    '<rect x="22" y="22" width="44" height="64" rx="6" fill="#ffd23f" transform="rotate(-14 44 54)"/><rect x="56" y="34" width="44" height="64" rx="6" fill="#e23b2e" transform="rotate(12 78 66)"/><path class="h" d="M30 30l2 14" transform="rotate(-14 44 54)"/>',
  cornerflag:
    '<path d="M36 112V14" fill="none" style="stroke-width:5"/><path d="M38 14l50 14-50 16z" fill="#ffd23f"/><path d="M38 14l50 14-50 16" fill="none"/><path d="M38 22l30 8" fill="none" style="stroke:#e23b2e;stroke-width:6" class="n"/><path d="M10 112a26 26 0 0 1 52 0" fill="none" style="stroke:#fff;stroke-width:4"/><path d="M4 112h112" fill="none" style="stroke:#2fb36a;stroke-width:6"/>',
};

export const SPRITES: Record<string, string> = {
  ...FOOTBALL,
  // generic pictures for the Marvel film cards (no characters or logos)
  hammer: '<path d="M58 56l8 0 4 52a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" fill="#a0643a"/><path d="M57 100h14" fill="none" style="stroke-width:3"/><rect x="24" y="20" width="72" height="40" rx="8" fill="#b9c3d6"/><path d="M32 30h56" fill="none" style="stroke:#fff;stroke-width:4" opacity=".7"/><rect x="52" y="16" width="16" height="48" rx="3" fill="#8e9ab3"/><path d="M64 108l6 8" fill="none"/>',
  spider: '<path d="M44 56L20 36l-6 8M44 64L16 64l-6 8M46 72L22 92l-2 10M76 56l24-20 6 8M76 64l28 0 6 8M74 72l24 20 2 10" fill="none"/><ellipse cx="60" cy="76" rx="20" ry="24" fill="#7a5bc4"/><circle cx="60" cy="46" r="14" fill="#7a5bc4"/><path d="M50 70c4-6 16-6 20 0" fill="none" style="stroke:#fff;stroke-width:3" opacity=".5"/><circle cx="55" cy="44" r="3" class="n" fill="#fff"/><circle cx="65" cy="44" r="3" class="n" fill="#fff"/>',
  robot: '<path d="M60 18v10" fill="none"/><circle cx="60" cy="15" r="5" fill="#ff4b4b"/><rect x="28" y="28" width="64" height="50" rx="14" fill="#b9c3d6"/><rect x="38" y="40" width="44" height="18" rx="9" fill="#1b1033"/><circle cx="50" cy="49" r="4" class="n" fill="#ff4b4b"/><circle cx="70" cy="49" r="4" class="n" fill="#ff4b4b"/><path d="M46 68h28" fill="none"/><rect x="36" y="82" width="48" height="28" rx="8" fill="#8e9ab3"/><path d="M28 88l-10 14M92 88l10 14" fill="none"/><circle cx="60" cy="96" r="6" fill="#7ad7ff"/>',
  atom: '<ellipse cx="60" cy="60" rx="44" ry="16" fill="none" style="stroke:#e23636"/><ellipse cx="60" cy="60" rx="44" ry="16" fill="none" transform="rotate(60 60 60)" style="stroke:#e23636"/><ellipse cx="60" cy="60" rx="44" ry="16" fill="none" transform="rotate(-60 60 60)" style="stroke:#e23636"/><circle cx="60" cy="60" r="11" fill="#ffd23f"/><circle cx="104" cy="60" r="5" fill="#7ad7ff"/><circle cx="38" cy="22" r="5" fill="#7ad7ff"/><circle cx="38" cy="98" r="5" fill="#7ad7ff"/>',
  claws: '<path d="M28 106c0-16 12-24 32-24s32 8 32 24z" fill="#8e9ab3"/><rect x="30" y="76" width="60" height="16" rx="8" fill="#5c6680"/><path d="M38 80L30 16l18 62M54 78l2-66 10 66M76 80l10-64-18 62" fill="#dfe6f2"/><path d="M37 30l3 26M58 24l1 30M80 30l-3 26" fill="none" style="stroke:#fff;stroke-width:3" opacity=".7"/>',
  // a crowned swan on the water (Barbie of Swan Lake)
  swan: '<path d="M8 106q13-8 26 0t26 0t26 0t26 0" fill="none" style="stroke:#5fb8e8;stroke-width:5"/><path d="M52 86C34 66 32 40 48 28c8-6 18-5 22 0" fill="none" style="stroke-width:15"/><path d="M52 86C34 66 32 40 48 28c8-6 18-5 22 0" fill="none" style="stroke:#fff;stroke-width:8"/><path d="M18 78c4 18 20 24 44 24 26 0 40-12 44-34-10 8-22 10-34 8-16-3-34 2-54 2z" fill="#fff"/><path d="M60 88c12-14 30-16 42-12-8 10-24 14-42 12z" fill="#f2e9ff"/><path d="M74 32l15 6-15 5z" fill="#ff9f43"/><circle cx="66" cy="34" r="9" fill="#fff"/><circle class="n" cx="68" cy="32" r="2.6" fill="#4a2350"/><path d="M57 25l2-9 5 6 4-7 2 9" fill="#ffd23f" style="stroke-width:2.5"/>',
  ...TV,
  ...ELEMENTS,
  ...MORE,
  snail: '<path d="M12 96c0-9 10-13 24-13h58c9 0 14 6 12 13z" fill="#f4c27a"/><circle cx="56" cy="60" r="27" fill="#ff8a5b"/><path d="M56 60m-5 0a5 5 0 1 1 10 0a11 11 0 1 1-21 1a17 17 0 1 1 33 3" fill="none"/><path class="h" d="M36 46a24 24 0 0 1 14-10"/><path d="M92 84l-6-26M102 84l4-26" fill="none"/><circle cx="85" cy="55" r="6" fill="#fff"/><circle cx="107" cy="55" r="6" fill="#fff"/><circle class="n" cx="86" cy="56" r="2.6" fill="#0e2a47"/><circle class="n" cx="106" cy="56" r="2.6" fill="#0e2a47"/>',
  burger: '<path d="M22 58c0-20 16-31 38-31s38 11 38 31z" fill="#f6a63b"/><path class="h" d="M36 42c6-5 14-8 22-8"/><g class="n" fill="#fff4d6"><ellipse cx="46" cy="44" rx="3" ry="2"/><ellipse cx="62" cy="37" rx="3" ry="2"/><ellipse cx="77" cy="45" rx="3" ry="2"/><ellipse cx="58" cy="50" rx="3" ry="2"/></g><path d="M18 62q6-6 12 0t12 0t12 0t12 0t12 0t12 0t12 0v6H18z" fill="#6fd36b"/><rect x="20" y="68" width="80" height="14" rx="7" fill="#8b4a2b"/><path d="M24 84h72v5c0 6-4 10-10 10H34c-6 0-10-4-10-10z" fill="#f6a63b"/>',
  note: '<path d="M48 28l50-11v12l-50 11z" fill="#0e2a47"/><path d="M50 34v52M96 24v52" fill="none" style="stroke-width:5"/><ellipse cx="40" cy="88" rx="13" ry="10" fill="#ffd23f" transform="rotate(-20 40 88)"/><ellipse cx="86" cy="78" rx="13" ry="10" fill="#ffd23f" transform="rotate(-20 86 78)"/>',
  anchor: '<circle cx="60" cy="22" r="9" fill="none" style="stroke-width:6"/><rect x="54" y="30" width="12" height="62" rx="5" fill="#c9d6df"/><rect x="34" y="40" width="52" height="10" rx="5" fill="#c9d6df"/><path d="M20 68q2 32 40 32t40-32" fill="none" style="stroke-width:14"/><path d="M20 68q2 32 40 32t40-32" fill="none" style="stroke:#c9d6df;stroke-width:7"/><path d="M10 74l10-16 10 16z" fill="#c9d6df"/><path d="M90 74l10-16 10 16z" fill="#c9d6df"/>',
  screen: '<rect x="18" y="20" width="84" height="64" rx="12" fill="#e9e3cf"/><rect x="28" y="30" width="64" height="42" rx="7" fill="#123f6b"/><g class="n" fill="#8ff0ff"><rect x="36" y="38" width="30" height="5" rx="2"/><rect x="36" y="48" width="44" height="5" rx="2"/><rect x="36" y="58" width="12" height="7" rx="1"/></g><path d="M50 84l-4 12h28l-4-12z" fill="#cfc6aa"/><rect x="32" y="94" width="56" height="9" rx="4" fill="#cfc6aa"/><circle class="n" cx="92" cy="78" r="2.5" fill="#ff6b5b"/>',
  helmet: '<rect x="28" y="84" width="64" height="18" rx="7" fill="#d48f1f"/><circle cx="60" cy="56" r="34" fill="#f2b43c"/><circle cx="60" cy="58" r="18" fill="#9fe3f5"/><path class="h" d="M50 52a12 12 0 0 1 9-7"/><g fill="#d48f1f" style="stroke-width:2"><circle cx="60" cy="33" r="3.5"/><circle cx="35" cy="58" r="3.5"/><circle cx="85" cy="58" r="3.5"/></g>',
  wheel: wheel,
  shell: '<path d="M60 98L20 56c4-22 20-34 40-34s36 12 40 34z" fill="#ffb3a7"/><path d="M60 98L30 36M60 98L45 26M60 98V22M60 98l15-72M60 98l30-62" fill="none" style="stroke-width:2.5"/><path d="M48 98h24l-5 9H53z" fill="#ff8f7f"/>',
  jellyfish: '<path d="M40 64q-6 14 2 24t0 22M54 66q-4 16 4 26M68 66q6 14-2 24t2 18M82 64q4 12-4 22" fill="none"/><path d="M24 64c0-24 16-40 36-40s36 16 36 40q-6-5-12 0q-6-5-12 0q-6-5-12 0q-6-5-12 0q-6-5-12 0q-6-5-12 0z" fill="#8fd3ff"/><path class="h" d="M36 48c4-8 12-13 20-14"/><circle class="n" cx="50" cy="50" r="3" fill="#0e2a47"/><circle class="n" cx="70" cy="50" r="3" fill="#0e2a47"/><path d="M55 56q5 4 10 0" fill="none" style="stroke-width:2.5"/>',
  crown: '<path d="M18 86L24 38l20 22 16-30 16 30 20-22 6 48z" fill="#ffd23f"/><rect x="18" y="82" width="84" height="16" rx="4" fill="#f2a900"/><circle cx="60" cy="90" r="5" fill="#ff6b5b"/><circle cx="38" cy="90" r="4" fill="#2fd8a6"/><circle cx="82" cy="90" r="4" fill="#2fd8a6"/><circle cx="24" cy="36" r="5" fill="#ffd23f"/><circle cx="60" cy="28" r="5" fill="#ffd23f"/><circle cx="96" cy="36" r="5" fill="#ffd23f"/>',
  ship: '<path d="M60 16v62" fill="none" style="stroke-width:5"/><path d="M62 20q30 18 2 52z" fill="#f4f1e8"/><path d="M58 26q-26 18-2 46z" fill="#e6e0cc"/><path d="M60 16l16 5-16 5z" fill="#ff6b5b"/><path d="M10 74h100l-14 24H26z" fill="#9a5b2c"/><g fill="#fff" style="stroke-width:2"><circle cx="40" cy="84" r="3.5"/><circle cx="60" cy="84" r="3.5"/><circle cx="80" cy="84" r="3.5"/></g><path d="M6 106q9-7 18 0t18 0t18 0t18 0t18 0t18 0" fill="none" style="stroke:#fff;stroke-width:4"/>',
  clapper: '<rect x="16" y="50" width="88" height="50" rx="6" fill="#22313f"/><g transform="rotate(-12 18 48)"><rect x="16" y="32" width="88" height="16" rx="3" fill="#fff"/><path class="n" d="M28 32h12l-8 16H20zM52 32h12l-8 16H44zM76 32h12l-8 16H68zM100 32h4v8l-4 8H92z" fill="#22313f"/></g><circle cx="20" cy="50" r="4" fill="#c9d6df"/><g class="n" fill="#8ff0ff"><rect x="26" y="66" width="34" height="5" rx="2"/><rect x="26" y="78" width="52" height="5" rx="2"/><rect x="26" y="88" width="24" height="5" rx="2"/></g>',
  trophy: '<path d="M34 30c-16 0-18 26 2 28M86 30c16 0 18 26-2 28" fill="none" style="stroke-width:6"/><path d="M32 20h56v24c0 18-12 30-28 30S32 62 32 44z" fill="#ffd23f"/><path class="h" d="M42 28v14c0 8 4 14 10 18"/><rect x="53" y="73" width="14" height="12" fill="#f2a900"/><rect x="38" y="84" width="44" height="16" rx="4" fill="#c9872a"/><path d="M60 32l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff4b0" style="stroke-width:2"/>',
  octopus: '<path d="M38 66q-12 18-26 14M48 70q-6 22-16 28M60 72q0 22 6 30M72 70q8 20 20 24M82 66q14 12 26 6" fill="none" style="stroke-width:13"/><path d="M38 66q-12 18-26 14M48 70q-6 22-16 28M60 72q0 22 6 30M72 70q8 20 20 24M82 66q14 12 26 6" fill="none" style="stroke:#e879c6;stroke-width:6"/><ellipse cx="60" cy="46" rx="30" ry="28" fill="#e879c6"/><path class="h" d="M40 36c4-8 10-12 18-14"/><circle cx="50" cy="50" r="6" fill="#fff"/><circle cx="70" cy="50" r="6" fill="#fff"/><circle class="n" cx="51" cy="51" r="2.6" fill="#0e2a47"/><circle class="n" cx="71" cy="51" r="2.6" fill="#0e2a47"/>',
  coins: coins,
  book: '<path d="M60 34c-12-8-30-10-44-6v62c14-4 32-2 44 6z" fill="#fff"/><path d="M60 34c12-8 30-10 44-6v62c-14-4-32-2-44 6z" fill="#eaf8fd"/><path d="M26 42c10-2 20-1 26 2M26 54c10-2 20-1 26 2M26 66c10-2 20-1 26 2M68 44c6-3 16-4 26-2M68 56c6-3 16-4 26-2M68 68c6-3 16-4 26-2" fill="none" style="stroke-width:2.5"/><path d="M16 90v6c14-4 32-2 44 6 12-8 30-10 44-6v-6c-14-4-32-2-44 6-12-8-30-10-44-6z" fill="#ff6b5b"/>',
  mic: '<path d="M36 50c0 18 10 28 24 28s24-10 24-28" fill="none" style="stroke-width:5"/><path d="M60 78v16" fill="none" style="stroke-width:5"/><rect x="40" y="94" width="40" height="9" rx="4" fill="#c9d6df"/><rect x="44" y="16" width="32" height="50" rx="16" fill="#c9d6df"/><path d="M47 30h26M45 40h30" fill="none" style="stroke-width:2.5"/><rect x="44" y="47" width="32" height="6" fill="#ff6b5b" style="stroke-width:2.5"/>',
  magnifier: '<path d="M74 72l26 26" fill="none" style="stroke-width:16"/><path d="M74 72l26 26" fill="none" style="stroke:#a8652e;stroke-width:9"/><circle cx="52" cy="50" r="28" fill="#bfefff" style="stroke-width:10"/><circle cx="52" cy="50" r="28" fill="none" style="stroke:#f2b43c;stroke-width:5"/><path class="h" d="M38 42a18 18 0 0 1 14-10"/>',
  pencil: '<g transform="rotate(-40 60 60)"><rect x="20" y="50" width="62" height="20" fill="#ffd23f"/><path d="M82 50l22 10-22 10z" fill="#f4c27a"/><path class="n" d="M98 57l6 3-6 3z" fill="#0e2a47"/><rect x="10" y="50" width="12" height="20" rx="3" fill="#ff8fa3"/><rect x="20" y="50" width="8" height="20" fill="#c9d6df"/><path d="M30 60h52" fill="none" style="stroke-width:2"/></g>',
  crab: '<path d="M36 74l-16 8M38 80l-12 14M84 74l16 8M82 80l12 14" fill="none" style="stroke-width:5"/><path d="M36 62q-14-6-16-20M84 62q14-6 16-20" fill="none" style="stroke-width:5"/><path d="M20 44c-10-2-12-16-4-22 2 6 6 8 12 8-2 6-4 10-8 14z" fill="#ff7a45"/><path d="M100 44c10-2 12-16 4-22-2 6-6 8-12 8 2 6 4 10 8 14z" fill="#ff7a45"/><ellipse cx="60" cy="68" rx="30" ry="20" fill="#ff7a45"/><path class="h" d="M40 62c4-6 10-9 16-10"/><path d="M52 50v-12M68 50v-12" fill="none"/><circle cx="52" cy="36" r="6" fill="#fff"/><circle cx="68" cy="36" r="6" fill="#fff"/><circle class="n" cx="53" cy="37" r="2.5" fill="#0e2a47"/><circle class="n" cx="67" cy="37" r="2.5" fill="#0e2a47"/><path d="M52 72q8 6 16 0" fill="none" style="stroke-width:3"/>',
  whale: '<path d="M50 32q-2-12-10-16M54 30v-16M58 32q2-12 10-16" fill="none" style="stroke:#fff;stroke-width:4"/><path d="M12 66c0-18 18-30 42-30 26 0 40 12 44 26l12-14-2 32-12-8c-6 16-22 22-42 22-24 0-42-10-42-28z" fill="#5aa9e6"/><path d="M22 78c8 8 20 12 34 12 12 0 22-4 28-10" fill="none" style="stroke-width:3"/><path class="h" d="M30 48c8-5 16-6 24-6"/><circle class="n" cx="32" cy="62" r="3.5" fill="#0e2a47"/>',
  acorn: '<path d="M34 54c0 26 12 44 26 48 14-4 26-22 26-48z" fill="#c98a4b"/><path class="h" d="M44 62c0 14 4 24 10 30"/><path d="M26 54c0-18 15-28 34-28s34 10 34 28z" fill="#8b5a2b"/><path d="M38 44l6-8M50 40l4-9M64 40l-2-9M76 44l-4-8" fill="none" style="stroke-width:2.5"/><path d="M60 26c0-8 4-12 10-14" fill="none" style="stroke-width:5"/>',
  bubbles: '<path d="M30 104l30-40" fill="none" style="stroke-width:10"/><path d="M30 104l30-40" fill="none" style="stroke:#ff6b5b;stroke-width:5"/><circle cx="68" cy="52" r="14" fill="none" style="stroke-width:7"/><circle cx="68" cy="52" r="14" fill="none" style="stroke:#ffd23f;stroke-width:3"/><circle cx="88" cy="24" r="14" fill="#cdf3ff"/><circle cx="40" cy="30" r="10" fill="#cdf3ff"/><circle cx="102" cy="58" r="8" fill="#cdf3ff"/><path class="h" d="M80 20a9 9 0 0 1 7-5"/>',
  phone: '<path d="M18 50c0-14 18-22 42-22s42 8 42 22v6H82v-8c-6-3-14-4-22-4s-16 1-22 4v8H18z" fill="#ff6b5b"/><path d="M26 98l8-36h52l8 36z" fill="#ff6b5b"/><circle cx="60" cy="80" r="11" fill="#fff4d6"/><circle class="n" cx="60" cy="80" r="3" fill="#0e2a47"/>',
  boot: '<path d="M38 18h28v52l30 8c8 2 12 8 12 16v4H30V30c0-6 4-12 8-12z" fill="#b5652f"/><rect x="26" y="96" width="86" height="10" rx="4" fill="#5a3418"/><path d="M40 34h22M40 44h22M40 54h22" fill="none" style="stroke:#fff4d6;stroke-width:3"/><path class="h" d="M78 82c8 1 14 4 18 8"/>',
};
