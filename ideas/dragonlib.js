/* Draws a long storybook dragon along any list of points. Head faces left in its own space. */
const DRAGON = (() => {
  function spline(P, step = 6) { // centripetal-ish Catmull-Rom, evenly resampled
    const o = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c, n = Math.max(6, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 4));
      for (let k = 0; k < n; k++) { const t = k / n, q = t * t, r = q * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * q + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * r))); }
    }
    o.push(P.at(-1));
    const e = [o[0]]; let acc = 0;
    for (let i = 1; i < o.length; i++) { acc += Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]); if (acc >= step) { e.push(o[i]); acc = 0; } }
    return e;
  }
  function body(P, width, { side = 1, spike = 1, step = 6, smooth = 0 } = {}) {
    let S = spline(P, step);
    for (let k = 0; k < 3 && smooth; k++) { const Q = S; S = Q.map((p, i) => { const m = Math.min(smooth, i, Q.length - 1 - i); let x = 0, y = 0; for (let j = -m; j <= m; j++) { x += Q[i + j][0]; y += Q[i + j][1]; } return [x / (2 * m + 1), y / (2 * m + 1)]; }); }
    const n = S.length, N = S.map((p, i) => { const a = S[Math.max(0, i - 2)], b = S[Math.min(n - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l * side, (b[0] - a[0]) / l * side]; });
    const w = S.map((_, i) => width(i / (n - 1))), at = (i, k) => [S[i][0] + N[i][0] * w[i] * k, S[i][1] + N[i][1] * w[i] * k], f = p => p[0].toFixed(1) + " " + p[1].toFixed(1);
    const L = S.map((_, i) => at(i, 1)), Rr = S.map((_, i) => at(i, -1)), B = S.map((_, i) => at(i, -.48));
    const out = "M" + L.map(f).join("L") + "L" + [...Rr].reverse().map(f).join("L") + "Z", belly = "M" + B.map(f).join("L") + "L" + [...Rr].reverse().map(f).join("L") + "Z";
    let ribs = "M" + B.map(f).join("L"), scales = "", spikes = "", d = 0;
    for (let i = 1; i < n - 1;) { const g = Math.max(2, Math.round(w[i] * .34 / step)); ribs += "M" + f(at(i, -.48)) + "Q" + f(at(Math.min(n - 1, i + g), -.75)) + " " + f(at(i, -1)); i += g; }
    for (let i = 2, r = 0; i < n - 3; r++) { const g = Math.max(2, Math.round(w[i] * .25 / step)), j = Math.min(n - 1, i + Math.round(g * 1.35)); for (let k = (r % 2 ? -.3 : -.12); k < .8; k += .36) { const a = at(i, Math.max(k - .18, -.48)), b = at(i, Math.min(k + .18, .95)), c = at(j, k - .16), e = at(j, k + .16); scales += `M${f(a)}C${f(c)} ${f(e)} ${f(b)}`; } i += g; }
    if (spike) for (let i = 3; i < n - 4;) { const g = Math.max(2, Math.round(w[i] * .62 / step)), j = Math.min(n - 1, i + g), m = Math.min(n - 1, i + Math.round(g * 1.05)); spikes += `M${f(at(i, .9))}Q${f(at(i, 1.25))} ${f(at(m, 1.3 + .22 * spike))}Q${f(at(j, 1.2))} ${f(at(j, .9))}Z`; i += g; }
    return { out, belly, ribs, scales, spikes, S, N, w };
  }
  const svg = (b, c, lw = 3) => `<g stroke="${c.ink}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"><path d="${b.spikes}" fill="${c.horn}"/><path d="${b.out}" fill="${c.body}"/><path d="${b.belly}" fill="${c.belly}" stroke="none"/><path d="${b.ribs}" fill="none" stroke-width="${lw * .7}"/><path d="${b.scales}" fill="none" stroke="${c.scale}" stroke-width="${lw * .75}"/><path d="${b.out}" fill="none"/></g>`;
  // head in a 300x230 box; neck joins around (262,134) with half-width ~46
  const head = (c, lw = 3) => `<g stroke="${c.ink}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round">
<path d="M206 66C222 38 252 22 296 22 276 36 262 50 250 78z" fill="${c.horn}"/>
<path d="M236 76c22-10 40-8 58 4-16 2-24 8-30 16 16 0 28 8 36 22-16-4-28-2-38 6 12 6 18 16 20 30-14-10-28-12-42-8z" fill="${c.fin}"/>
<path d="M172 140C138 150 98 146 62 146 46 146 40 156 46 166 60 182 104 186 150 184 190 184 224 186 262 182L262 120 180 112z" fill="${c.body}"/>
<path d="M62 168C104 178 160 170 262 162L262 182C224 186 190 184 150 184 104 186 66 182 50 170z" fill="${c.belly}" stroke="none"/>
<path d="M150 184C104 186 60 182 46 166" fill="none"/>
<path d="M170 140C140 148 100 146 66 146L60 134 172 126z" fill="${c.mouth}"/>
<path d="M72 146l7-17 8 17zM98 147l6-14 7 14z" fill="#fff"/>
<path d="M262 88C240 64 214 50 184 48 166 44 150 52 142 66 122 72 104 84 84 82 74 66 48 64 34 78 18 88 12 104 20 118 26 130 44 130 60 130 78 126 96 138 118 138 140 138 160 128 178 138 186 142 196 140 202 132L262 150z" fill="${c.body}"/>
<path d="M44 130l6 17 9-17zM76 128l8 18 9-13zM112 138l7 13 7-14z" fill="#fff"/>
<path d="M204 92c-12 6-16 18-10 30M222 92c-12 6-16 20-8 32M240 96c-10 6-13 18-7 28" fill="none" stroke="${c.scale}" stroke-width="${lw * .8}"/>
<path d="M86 84c10 8 30 4 44-6M98 94c12 4 22 0 32-6" fill="none" stroke="${c.scale}" stroke-width="${lw * .8}"/>
<path d="M38 96c4-9 16-9 18-1-6-2-12-1-18 1z" fill="${c.ink}"/>
<path d="M192 62C206 30 226 8 262 0 244 22 232 42 226 72 214 78 200 74 192 62z" fill="${c.horn}"/><path d="M206 48l16 8M218 30l14 8M234 16l10 6" fill="none" stroke-width="${lw * .7}"/>
<path d="M46 166c-6 14-18 20-30 20 6-6 8-12 8-20 8 2 14 0 20-6zM62 178c0 14-8 24-20 30 2-10 0-18-4-26z" fill="${c.fin}"/>
<g><ellipse cx="160" cy="80" rx="17" ry="18" fill="#fff"/><g class="pupil"><ellipse cx="157" cy="82" rx="7.5" ry="11" fill="${c.ink}" stroke="none"/><circle cx="154" cy="77" r="2.8" fill="#fff" stroke="none"/></g><path d="M138 70C150 54 172 56 184 72 172 66 154 62 138 70z" fill="${c.body}"/></g>
<path d="M250 70L284 62 274 84 304 88 280 106 310 120 282 130 306 148 276 152 292 174 264 170 266 194 246 184C256 150 258 108 250 70z" fill="${c.fin}"/><path d="M254 92l18-2M256 112l22 0M257 132l22 2M254 152l18 6" fill="none" stroke-width="${lw * .7}"/>
<path d="M30 112C6 116-10 106-20 88M34 118C10 130-12 128-26 116" fill="none" stroke-width="${lw * 1.1}"/></g>`;
  return { spline, body, svg, head };
})();
