/* Spines that can be read in the portrait, as quads in its 1400x909 pixels:
   post, top-left, top-right, bottom-right, bottom-left */
const SP = [[151, 6, 54, 14, 52, 126, 322, 112, 322], [124, 46, 103, 57, 101, 153, 322, 141, 322], [532, 149, 178, 161, 175, 226, 322, 212, 322], [94, 115, 58, 126, 58, 238, 312, 228, 316], [31, 162, 100, 170, 98, 262, 322, 250, 322], [273, 166, 92, 185, 88, 276, 300, 274, 322, 262, 322], [42, 185, 92, 196, 90, 296, 320, 283, 322], [59, 343, 69, 356, 66, 480, 320, 470, 322],
[377, 1172, 2, 1186, 4, 1023, 322, 1011, 322], [767, 1171, 36, 1180, 37, 1038, 322, 1024, 322], [192, 1164, 100, 1171, 100, 1060, 312, 1046, 318], [519, 1334, 52, 1343, 50, 1222, 320, 1206, 321], [164, 1335, 117, 1350, 116, 1262, 321, 1244, 321],
[18, 250, 442, 260, 442, 245, 674, 235, 674], [190, 262, 441, 273, 441, 257, 674, 247, 674], [238, 416, 404, 425, 405, 396, 673, 383, 673], [447, 439, 381, 449, 381, 418, 673, 407, 673], [55, 467, 372, 478, 374, 448, 575, 437, 655, 431, 668],
[165, 987, 477, 1005, 479, 1058, 688, 1048, 690], [280, 1004, 442, 1014, 441, 1084, 686, 1071, 688], [193, 1014, 440, 1024, 439, 1096, 684, 1085, 687]];
const svg = $("#pic"), c1 = $("#c1"), c2 = $("#c2"), idle = () => { c1.textContent = "Some of these spines will open."; c2.textContent = "" }; idle();
svg.insertAdjacentHTML("beforeend", `<defs><filter id="up"><feComponentTransfer><feFuncR type="linear" slope="1.7" intercept=".09"/><feFuncG type="linear" slope="1.62" intercept=".08"/><feFuncB type="linear" slope="1.45" intercept=".06"/></feComponentTransfer></filter>${SP.map((s, i) => `<clipPath id="k${i}"><polygon points="${s.slice(1)}"/></clipPath>`).join("")}</defs>` + SP.map((s, i) => { const b = BOOKS.find(b => b.n === s[0]); return `<a href="${post(s[0])}" data-i="${i}" aria-label="${b.t.replace(/"/g, "&quot;")}"><image href="../jonah.webp" width="1400" height="909" clip-path="url(#k${i})" filter="url(#up)"/><polygon points="${s.slice(1)}"/></a>` }).join(""));
const on = a => { const b = BOOKS.find(b => b.n === SP[a.dataset.i][0]); c1.textContent = `${b.t}, ${b.a}`; c2.innerHTML = `<a href="${a.getAttribute("href")}" tabindex="-1">Read the review</a>` }, as = $$("a", svg);
as.forEach(a => { a.onmouseenter = a.onfocus = () => on(a); a.onmouseleave = a.onblur = () => matchMedia("(hover:hover)").matches && idle() });
/* By touch the spines are too thin to hit, so a tap lights the nearest one and the caption carries the link. */
if (matchMedia("(hover:none)").matches) svg.addEventListener("click", e => {
  e.preventDefault(); const q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const p = q.matrixTransform(svg.getScreenCTM().inverse());
  const gap = s => { const y0 = (s[2] + s[4]) / 2, y1 = (s[6] + s[8]) / 2, t = Math.max(0, Math.min(1, (p.y - y0) / (y1 - y0))), x0 = (s[1] + s[3]) / 2, x1 = (s[5] + s[7]) / 2; return Math.hypot(p.x - x0 - (x1 - x0) * t, p.y - y0 - (y1 - y0) * t) };
  const k = SP.map((s, i) => [gap(s), i]).sort((a, b) => a[0] - b[0])[0][1]; as.forEach((a, i) => $("image", a).style.opacity = i === k ? 1 : ""); on(as[k]);
});
/* on arrival, light passes once along the spines */
if (!calm) $$("a image", svg).map((e, i) => [SP[i][1], e]).sort((a, b) => a[0] - b[0]).forEach(([, e], i) => e.animate([{ opacity: 0 }, { opacity: .75, offset: .4 }, { opacity: 0 }], { duration: 900, delay: 700 + i * 90 }));
