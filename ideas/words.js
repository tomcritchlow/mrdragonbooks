/* phrase in his About text -> covers to show, and a line from the first one's review (verbatim) */
const LINK = [
  [1, "professional storyteller", [420, 158, 756], 158, "Any frequent reader of folklore knows that storytellers use the forest to represent magic, danger, and uncertainty."],
  [1, "marvelously eldritch places", [168, 999, 815], 815, "Read on and you’ll encounter dark forests, royal intrigue, and tomes of the most eldritch lore."],
  [1, "all manner of wild shapes and sizes", [872, 76, 757], 757, "There he encounters a clan of strange beasts menaced by an eldritch wave of sentient slime that threatens to devour everything in its path."],
  [1, "human hearts beating within", [245, 59], 245, "Loneliness can weigh heavily on the human heart."],
  [2, "preschool students", [240], 240, "A personal anecdote: several years ago, I was lucky enough to have Nikki McClure come visit my preschool classroom (graciously arranged by the wonderful @heatherrossinsta)."],
  [2, "fire-breathing lizard", [665, 220], 0, ""],
  [2, "over one thousand picture books", [2, 501, 1000], 1, COPY.shelves]];
const bk = new Map(BOOKS.map(b => [b.n, b])), side = $("#side"), S = $(".s"); let t1 = COPY.about1, t2 = COPY.about2; const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
t1 = esc(t1); t2 = esc(t2).replace("available upon request", `<a href="${LINKS.mail}">available upon request</a>`);
side.innerHTML = `<div class="home on"><img class="por" src="../jonah.webp" width="1400" height="909" alt="Jonah Dragan in front of shelves of picture books"></div>`;
LINK.forEach(([p, w, bs, n, q], i) => { const s = `<span role="button" tabindex="0" data-i="${i}" aria-expanded="false">${w}</span>`; if (p === 1) t1 = t1.replace(w, s); else t2 = t2.replace(w, s);
  side.insertAdjacentHTML("beforeend", `<div data-i="${i}" inert><div class="st">${bs.map((b, j) => bk.get(b) ? `<a href="${post(b)}" style="left:${[0, 33, 46][j] * (bs.length === 2 && j ? 1.2 : 1)}%;top:${[0, 46, 8][j]}px;z-index:${[1, 3, 2][j]}" aria-label="${bk.get(b).t}"><img src="${cover(b)}" alt="" loading="lazy"></a>` : "").join("")}</div><p>${q ? `“${esc(q)}” <a href="${post(n)}">Read the review</a>` : `<a href="${post(bs[0])}">Read the review</a>`}</p></div>`) });
$("#p1").innerHTML = t1; $("#p2").innerHTML = t2;
let cur = -1, timer; function show(i) { clearTimeout(timer); cur = i; S.classList.toggle("dim", i >= 0); document.body.classList.toggle("dim", i >= 0); $$(".txt span").forEach(b => { const o = +b.dataset.i === i; b.classList.toggle("on", o); b.setAttribute("aria-expanded", o) }); $$("#side>div").forEach(d => { const o = d.dataset.i ? +d.dataset.i === i : i < 0; d.classList.toggle("on", o); if (d.dataset.i) d.inert = !o }) }
const later = () => { clearTimeout(timer); timer = setTimeout(() => show(-1), 900) }, mouse = matchMedia("(hover:hover)").matches;
$$(".txt span").forEach(b => { const i = +b.dataset.i; if (mouse) { b.onmouseenter = () => show(i); b.onmouseleave = later } b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(cur === i ? -1 : i) } }; b.onclick = e => { e.stopPropagation(); show(!mouse && cur === i ? -1 : i) } });
if (mouse) { side.onmouseenter = () => clearTimeout(timer); side.onmouseleave = later } document.addEventListener("click", e => !side.contains(e.target) && show(-1)); addEventListener("keydown", e => e.key === "Escape" && show(-1));
