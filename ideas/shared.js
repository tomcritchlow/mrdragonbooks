/* Shared by the design ideas. Every line in COPY is verbatim from Jonah's homepage or his
   Instagram captions (post number noted). Don't rewrite them. */
const COPY = {
  name: "Jonah Dragan",
  tagline: "Author, Storyteller, and Entertainer",
  about1: "Jonah Dragan, an author, early childhood educator, and professional storyteller, has been writing in one form or another for as long as he can remember. In lyrical prose and flowing verse, he spins tales of marvelously eldritch places. His characters come in all manner of wild shapes and sizes, but look closer and you’ll find human hearts beating within.",
  about2: "Affectionately known to his preschool students as “Mr. Dragan” (yes, pronounced just like the fire-breathing lizard), Jonah lives in Brooklyn, New York with one husband and over one thousand picture books. He is a member of the Society for Children’s Book Writers and Illustrators, and sits on the Bank Street Children’s Book Committee. He has several completed picture book manuscripts, available upon request, and is currently seeking representation.",
  tatter: "Adam and Jonah Dragan bring you magical adaptation of this Norse folktale. A king and queen wish for a child and receive a very unexpected surprise. As the years pass, one unusual princess proves that being different can be a powerful strength.",
  tatterMeta: "Grimm, Grimmer, Grimmest · Adam’s Sneak Peeks · October 7, 2026",
  retelling: "Jonah’s retelling of a Norwegian folktale…",
  thousand: "One thousand days. One thousand books. I cannot thank you enough for reading along with me.", // 1001
  candles: "Let’s take a little journey down to the realm of enchantment and danger, where candles flicker behind darkened windowpanes and fog drifts in among the shadows.", // 329
  door: "Come and make your way through this forbidden door…if you dare.", // 501
  fork: "The road ahead of you lies forked. Which path will you take—the path of needles or the path of pins?", // 893
  lore: "Read on and you’ll encounter dark forests, royal intrigue, and tomes of the most eldritch lore.", // 815
  come: "Come along, Gentle Readers", // 996
  shelves: "My husband and I recently had these shelves built into our living room to house my collection of more than a thousand picture books. I am over the moon.", // 1
  woods: "Let us enter the wild woodlands and wander among the trees", // 836
  farewell: "Until then, safe travels…and happy reading.", // 1001
  bow: "Let us take a bow" // 498
};
const LINKS = {
  tatter: "https://podcasts.apple.com/us/podcast/adams-sneak-peeks-tatterhood/id1436651521?i=1000793735016",
  mail: "mailto:jonah.dragan@gmail.com",
  insta: "https://www.instagram.com/jonahdragan/",
  yt: "https://www.youtube.com/channel/UClKCjxEVvzTh797RtVWpkKQ",
  books: "../1000/"
};
const post = n => `../1000/posts/${String(n).padStart(4, "0")}.html`;
const cover = n => `covers/${n}.webp`, big = n => `big/${n}.webp`;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rng = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

$$("[data-copy]").forEach(e => e.textContent = COPY[e.dataset.copy]);
$$("[data-link]").forEach(e => e.href = LINKS[e.dataset.link]);
$$("[data-video]").forEach(e => {
  e.innerHTML = `<button type="button" aria-label="Play East of the Sun and West of the Moon"><img src="video.jpg" alt=""><i></i></button>`;
  e.firstChild.onclick = () => e.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/uS1Y59ONe4M?autoplay=1" title="East of the Sun and West of the Moon" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
});

const QUIET = [["line", "One line"], ["window", "The window"], ["spines", "Spines"], ["today", "A book for today"], ["endpapers", "Endpapers"], ["ribbon", "The ribbon"], ["words", "His own words"]];
const WILD = [["candle", "Candlelight"], ["gilt", "Cloth & gilt"], ["floor", "The floor"], ["shelf", "The living room"], ["question", "A question first"], ["woods", "Into the woods"], ["theatre", "Toy theatre"], ["dragon", "The long dragon"]];
const IDEAS = QUIET.some(x => location.pathname.endsWith("/" + x[0] + ".html")) ? QUIET : WILD;
(() => {
  const i = IDEAS.findIndex(x => location.pathname.endsWith("/" + x[0] + ".html"));
  const st = document.createElement("style");
  st.textContent = `[data-video]{position:relative;aspect-ratio:16/9;background:#111;overflow:hidden}[data-video] button{all:unset;cursor:pointer;display:block;width:100%;height:100%}[data-video] button:focus-visible{outline:3px solid #fff;outline-offset:-6px}[data-video] img{width:100%;height:100%;object-fit:cover;display:block}[data-video] i{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:#000b}[data-video] i:after{content:"";position:absolute;left:25px;top:19px;border:13px solid transparent;border-left:20px solid #fff;border-right:0}[data-video] iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .rv{position:fixed;z-index:9999;right:12px;bottom:12px;display:flex;font:500 13px/1 system-ui,sans-serif;background:#fff;color:#111;border-radius:6px;box-shadow:0 2px 14px #0006;overflow:hidden}.rv a{color:#111;text-decoration:none;padding:11px 12px}.rv a:hover{background:#e9e9e9}.rv a:focus-visible{outline:2px solid #06f;outline-offset:-2px}.rv a+a{border-left:1px solid #ddd}`;
  document.head.append(st);
  if (i < 0 || new URLSearchParams(location.search).has("clean")) return;
  const p = IDEAS[(i + IDEAS.length - 1) % IDEAS.length], n = IDEAS[(i + 1) % IDEAS.length], d = document.createElement("div");
  d.className = "rv";
  d.innerHTML = `<a href="${p[0]}.html" aria-label="Previous idea: ${p[1]}">←</a><a href="index.html">${i + 1} of ${IDEAS.length}: ${IDEAS[i][1].replace("&", "&amp;")}</a><a href="${n[0]}.html" aria-label="Next idea: ${n[1]}">→</a>`;
  document.body.append(d);
})();
