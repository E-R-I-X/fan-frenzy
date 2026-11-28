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

export const SPRITES: Record<string, string> = {
  ...ELEMENTS,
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
