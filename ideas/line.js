/* Each drawing is one open stroke from (0,0) to its far end; y is up-negative, 0 is the ground.
   The pen crosses the page left to right, drops down the margin, and comes back the other way.
   It starts as the tip of a tail and turns out to belong to somebody. */
const ART = {
  castle: { w: 760, d: "M0 0C34 2 70 -2 104 -2C118 -2 126 -10 124 -20C122 -30 110 -30 110 -21C110 -12 122 -6 140 -5C190 -2 214 -46 262 -48C292 -49 302 -38 318 -38L318 -112L311 -112L311 -124L320 -124L320 -118L329 -118L329 -124L338 -124L338 -118L347 -118L347 -124L356 -124L356 -112L349 -112L349 -78L372 -78L372 -150L364 -150L390 -204L390 -220L408 -214L390 -208L416 -150L408 -150L408 -92L424 -92L424 -100L434 -100L434 -92L444 -92L444 -100L454 -100L454 -92L464 -92L464 -130L458 -130L476 -166L494 -130L488 -130L488 -40C512 -44 536 -34 556 -22C574 -11 590 -4 604 -4L604 -26L596 -26L619 -48L642 -26L634 -26L634 -3C660 0 700 1 760 0" },
  ship: { w: 720, d: "M0 0C16 0 22 -12 36 -12C50 -12 52 2 66 2C80 2 86 -14 102 -14C118 -14 120 2 134 2C150 2 158 -16 176 -16C196 -16 198 0 214 0C228 0 234 -10 246 -14C240 -26 232 -40 226 -58C250 -50 276 -48 300 -48L300 -196C352 -184 384 -140 378 -92C352 -100 326 -100 300 -92L300 -48L300 -206L300 -222C312 -230 320 -214 334 -221C326 -212 312 -208 300 -210L300 -48C336 -46 372 -50 402 -64C398 -46 388 -28 374 -14C388 -8 392 2 408 2C424 2 428 -14 446 -14C462 -14 466 2 482 2C496 2 502 -12 518 -12C534 -12 536 0 552 0C570 0 578 -8 594 -8C612 -8 640 0 720 0" },
  books: { w: 700, d: "M0 0L190 0L190 -112L208 -112L208 0L208 -138L232 -138L232 0L232 -96L244 -96L244 0L244 -150L270 -150L270 -132L244 -132L270 -132L270 0L270 -118L286 -118L286 0L286 -126L304 -126L304 0L322 0L356 -120L376 -114L343 0L404 0C404 -8 404 -14 404 -20C426 -32 452 -30 470 -16C488 -30 514 -32 536 -20C536 -14 536 -8 536 0C514 -12 488 -10 470 2L470 -16L470 2C452 -10 426 -12 404 0L470 4L536 0L700 0" },
  dragon: { w: 712, end: 1, d: "M0 0C70 0 120 -2 160 -14L172 -34L186 -24L200 -48L216 -36L232 -62L248 -48L266 -76L280 -60L302 -88L314 -70L334 -92C330 -124 316 -160 290 -184C318 -182 338 -174 350 -158C364 -166 380 -160 386 -144C398 -146 408 -138 408 -124L412 -110L430 -146L434 -130L448 -176L456 -160C460 -184 470 -204 488 -216C478 -232 462 -240 446 -242C468 -252 492 -244 506 -228C520 -232 534 -230 546 -222C566 -218 588 -212 606 -202C618 -202 626 -192 620 -184C600 -180 580 -178 562 -180C580 -174 598 -170 612 -168C602 -156 570 -154 546 -162C528 -168 516 -160 510 -144C498 -108 500 -84 484 -52C480 -36 486 -18 492 -8L524 -8C530 -4 528 0 522 0L462 0C460 -14 456 -26 446 -34C400 -20 350 -18 312 -32C302 -24 300 -14 304 -8L332 -8C338 -4 336 0 330 0L276 0C272 -14 272 -26 280 -40" }
};
const NS = "http://www.w3.org/2000/svg", pen = $("#pen"), path = $("#p"), smoke = $("#smoke"), main = $("main");
const tmp = document.createElementNS(NS, "path"); pen.append(tmp); tmp.style.display = "none";
let L = [], tot = 0, cur = 0, goal = 0;
const jit = (() => { const r = rng(7), a = Array.from({ length: 400 }, () => r() * 2 - 1); return t => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return a[i % 400] * (1 - u) + a[(i + 1) % 400] * u } })();
function sample(d, step = 2) { tmp.setAttribute("d", d); const n = tmp.getTotalLength(), o = []; for (let s = 0; s <= n; s += step) { const p = tmp.getPointAtLength(s); o.push([p.x, p.y]) } const e = tmp.getPointAtLength(n); o.push([e.x, e.y]); return o }
function build() {
  const W = main.clientWidth, H = main.scrollHeight, m = W < 700 ? 9 : 22, pts = []; let t = 0;
  pen.setAttribute("width", W); pen.setAttribute("height", H);
  let eye = null;
  $$(".draw").forEach((el, i) => {
    const a = ART[el.dataset.d], k = Math.min(1, (W - 2 * m - 20) / (a.w + 20), (el.clientHeight - 16) / 232), y = el.offsetTop + el.clientHeight - 4, rtl = i % 2, span = W - 2 * m, off = a.end ? Math.max(0, span - a.w * k - (W < 700 ? 0 : span * .16)) : (span - a.w * k) * (i ? .62 : .8);
    const X = x => rtl ? W - m - off - x * k : m + off + x * k;
    if (!i) { // tail tip
      const s = .9; sample(`M2 0C14 -4 22 -10 33 -17C30 -10 24 -5 27 0C24 5 30 10 33 17C22 10 14 4 2 0M27 0`).slice(0, -1).forEach(p => pts.push([m + p[0] * s, y + p[1] * s])); pts.push([m + 27 * s, y]);
    } else {
      const [px, py] = pts.at(-1), r = Math.min(26, m + 4), s = rtl ? -1 : 1; // down the margin
      sample(`M${px} ${py}C${px - s * -0 + (rtl ? 1 : -1) * m * .7} ${py + 2} ${px + (rtl ? 1 : -1) * m * .7} ${py + r} ${px + (rtl ? 1 : -1) * m * .5} ${py + r * 2}L${px + (rtl ? 1 : -1) * m * .5} ${y - r * 2}C${px + (rtl ? 1 : -1) * m * .7} ${y - r} ${px + (rtl ? 1 : -1) * m * .5} ${y} ${px} ${y}`).forEach(p => pts.push(p));
    }
    pts.push(...sample(`M${pts.at(-1)[0]} ${y}L${X(0)} ${y}`));
    sample(a.d, 1.6).forEach(p => pts.push([X(p[0]), y + p[1] * k]));
    if (a.end) eye = [X, y, k]; else pts.push(...sample(`M${X(a.w)} ${y}L${rtl ? m : W - m} ${y}`));
  });
  const q = pts.map((p, i) => [p[0] + jit(i / 17) * .9, p[1] + jit(200 + i / 21) * .9]);
  path.setAttribute("d", "M" + q.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L"));
  L = []; let s = 0, my = 0; q.forEach((p, i) => { if (i) s += Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]); L.push([my = Math.max(my, p[1]), s]) });
  tot = path.getTotalLength(); path.style.strokeDasharray = tot;
  const [X, y, k] = eye, c = (x, v, r, f) => `<circle cx="${X(x)}" cy="${y + v * k}" r="${r * k}" fill="${f ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${f ? 0 : 1.8}"/>`;
  smoke.innerHTML = c(538, -206, 3.4, 1) + c(606, -193, 1.6, 1) + c(640, -206, 7) + c(660, -224, 10) + c(688, -248, 14);
  scroll();
}
function scroll() { const y = scrollY + innerHeight * .86 - main.offsetTop; let i = L.findIndex(p => p[0] > y); goal = i < 0 || scrollY + innerHeight > document.documentElement.scrollHeight - 30 ? tot : L[i][1] }
let last = 0; function tick(t) { const dt = Math.min(50, t - last); last = t; if (calm) cur = goal; else if (cur < goal) cur = Math.min(goal, cur + dt * Math.max(.95, (goal - cur) / 900)); path.style.strokeDashoffset = tot - cur; pen.classList.toggle("end", cur > tot - 4); requestAnimationFrame(tick) }
addEventListener("scroll", scroll, { passive: true }); new ResizeObserver(build).observe(main); document.fonts.ready.then(build); requestAnimationFrame(tick);
