/* ============================================================
   1) BOOKS — to add a book, add one line to this list.
      Copy a line, paste it below, change the title and author.
      Leave author as "" if you don't want to show one.
   ============================================================ */
const books = [
  { title: "A Good Girl's Guide to Murder", author: "Holly Jackson" },
  // { title: "Book title", author: "Author name" },
];

const list = document.getElementById("book-list");
list.innerHTML = "";                       // clears the <noscript> fallback
books.forEach(({ title, author }) => {
  const li = document.createElement("li");
  li.className = "book";
  const strong = document.createElement("strong");
  strong.textContent = title;              // textContent keeps odd characters safe
  li.appendChild(strong);
  if (author) {
    const span = document.createElement("span");
    span.textContent = author;
    li.appendChild(span);
  }
  list.appendChild(li);
});

/* ============================================================
   2) Real glass refraction — only Chromium browsers support
      SVG filters inside backdrop-filter. Others keep the blur.
   ============================================================ */
if (/Chrome\//.test(navigator.userAgent)) {
  document.documentElement.classList.add("lg");
}

/* ============================================================
   3) Header fades out slowly as you scroll down and
      slowly comes back as you scroll up.
   ============================================================ */
const header = document.getElementById("site-header");
const toTop = document.getElementById("to-top");
const FADE_DISTANCE = 320;                 // px of scrolling for a full fade
let hide = 0;
let lastY = window.scrollY;
let ticking = false;

function update() {
  const y = Math.max(window.scrollY, 0);
  hide = y < 10 ? 0 : Math.min(1, Math.max(0, hide + (y - lastY) / FADE_DISTANCE));
  lastY = y;
  header.style.setProperty("--hide", hide.toFixed(3));
  header.classList.toggle("gone", hide > 0.98);
  toTop.classList.toggle("show", y > 400);
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(update); ticking = true; }
}, { passive: true });
update();

/* ============================================================
   4) Scroll to top button
   ============================================================ */
toTop.addEventListener("click", () => {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
});
