const rb = $("#rb"), cv = $("canvas"), g = cv.getContext("2d"), un = $("#under"), pk = $("#pk"), N = BOOKS.length; let W, H, c = -1, mx = 0, k = 0, kt = 0, raf = 0;
const fix = h => { let [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); r *= 1.08; g *= .99; b *= .93; const m = (r + g + b) / 3; return "rgb(" + [r, g, b].map(v => Math.round(Math.max(0, Math.min(255, m + (v - m) * 1.35)))) + ")" }, sat2 = h => { const v = fix(h).match(/\d+/g).map(Number); return Math.max(...v) - Math.min(...v) };
/* the floor photos run blue, so correct that before choosing each book's stronger color */
const col = BOOKS.map(b => fix(sat2(b.d) > sat2(b.c) ? b.d : b.c));
const wt = i => 1 + k * 15 * Math.exp(-(((i - c) / 5) ** 2));
function paint() {
  raf = 0; k += (kt - k) * (calm ? 1 : .22); g.clearRect(0, 0, W, H); const u = W / N;
  if (c < 0 || k < .004) { for (let i = 0; i < N; i++) { g.fillStyle = col[i]; g.fillRect(i * u, 0, u + .6, H) } if (kt === 0) { c = -1; return } }
  else { // stretch the strips around the pointer, keeping the chosen one under it
    const w = BOOKS.map((_, i) => wt(i)), l = w.slice(0, c).reduce((a, b) => a + b, 0) + w[c] / 2, r = w.slice(c + 1).reduce((a, b) => a + b, 0) + w[c] / 2, sl = mx / l, sr = (W - mx) / r; let x = 0;
    for (let i = 0; i < N; i++) { const ww = i < c ? w[i] * sl : i > c ? w[i] * sr : w[i] / 2 * (sl + sr); g.fillStyle = col[i]; g.fillRect(x, 0, ww + .6, H); x += ww }
  } if (Math.abs(kt - k) > .004) ask();
} const ask = () => raf ||= requestAnimationFrame(paint);
function pick(i, x) { c = Math.max(0, Math.min(N - 1, i)); mx = Math.max(1, Math.min(W - 1, x ?? (c + .5) / N * W)); kt = 1; const b = BOOKS[c]; un.classList.add("on"); const im = $("img", pk), s = cover(b.n); if (im.getAttribute("src") !== s) im.src = s; $("b", pk).textContent = b.t; const [p, q] = $$("span", pk); p.textContent = b.a; $("a", pk).href = post(b.n); q.textContent = `No. ${b.n} of 1000`; pk.style.left = Math.max(W * .05, Math.min(W - 330 - 16, mx - 40)) + "px"; rb.setAttribute("aria-valuenow", c + 1); rb.setAttribute("aria-valuetext", `${b.t}, ${b.a}`); ask() }
const off = () => { kt = 0; un.classList.remove("on"); ask() }, open = () => c >= 0 && (location.href = post(BOOKS[c].n)), at = e => { const x = e.clientX - rb.getBoundingClientRect().left; pick(Math.floor(x / W * N), x) };
rb.onpointermove = at; rb.onpointerdown = at; rb.onpointerleave = e => e.pointerType === "mouse" && off(); rb.addEventListener("click", e => matchMedia("(hover:hover)").matches && open()); rb.onfocus = () => c < 0 && rb.matches(":focus-visible") && pick(0); rb.onblur = () => matchMedia("(hover:hover)").matches && off();
rb.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1, PageUp: 25, PageDown: -25, Home: -1e4, End: 1e4 }[e.key]; if (s) { e.preventDefault(); pick(c + s) } else if (e.key === "Enter") open(); else if (e.key === "Escape") off() };
new ResizeObserver(() => { const d = devicePixelRatio || 1; W = rb.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); paint() }).observe(rb);
