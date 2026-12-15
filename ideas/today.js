const M = "January February March April May June July August September October November December".split(" "), by = new Map(BOOKS.map(b => [b.n, b])); let d = new Date, at = 0;
if (/^#\d\d-\d\d$/.test(location.hash)) d = new Date(2024, +location.hash.slice(1, 3) - 1, +location.hash.slice(4));
const hsl = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), x = Math.max(r, g, b), n = Math.min(r, g, b), c = x - n, l = (x + n) / 2; return [c ? 60 * (x === r ? ((g - b) / c + 6) % 6 : x === g ? (b - r) / c + 2 : (r - g) / c + 4) : 0, c ? c / (1 - Math.abs(2 * l - 1)) : 0, l] };
function show() {
  const key = d => String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), list = DATES[key(d)] || DATES["02-28"]; at = Math.min(at, list.length - 1);
  const [n, y] = list[at], b = by.get(n), [h, s] = hsl(b.c), B = document.body.style, S = Math.min(38, 8 + s * 70);
  B.setProperty("--t", `hsl(${h} ${S}% 86%)`); B.setProperty("--k", `hsl(${h} ${Math.min(30, S)}% 14%)`);
  $("#dt").textContent = `${M[d.getMonth()]} ${d.getDate()}, ${y}`; $(".bk").innerHTML = `<a href="${post(n)}"><img src="${cover(n)}" alt="Cover of ${b.t.replace(/"/g, "&quot;")}"></a>`;
  $("#o").textContent = b.o; $("#ti").textContent = "Read the review"; $("#ti").href = post(n);
  $(".yr").innerHTML = list.map(([, y], i) => `<button type="button" aria-pressed="${i === at}" data-i="${i}">${y}${list.filter(x => x[1] === y).length > 1 ? ` (${list.filter((x, j) => x[1] === y && j <= i).length})` : ""}</button>`).join(""); $$(".yr button").forEach(e => e.onclick = () => { at = +e.dataset.i; show(); $$(".yr button")[at].focus() });
}
const go = n => { d.setDate(d.getDate() + n); at = 0; show() }; $("#pv").onclick = () => go(-1); $("#nx").onclick = () => go(1); show();
