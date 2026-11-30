// Back-to-top buttons and the scroll-down arrow on the home page.
document.querySelectorAll("[data-top]").forEach(b =>
    b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" })));
  // Anything marked data-down (the arrow, and "Work" on the home page) scrolls smoothly to the grid.
  document.querySelectorAll("[data-down]").forEach(el => el.addEventListener("click", e => {
    const work = document.querySelector(".work");
    if (!work) return;
    e.preventDefault();
    work.scrollIntoView({ behavior: "smooth" });
  }));
  const topBtn = document.querySelector(".top");
  window.addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 600), { passive: true });

// Click-to-load YouTube: show the thumbnail + play button (no title/channel bar),
// and swap in the real player only when the viewer clicks.
document.querySelectorAll('.frame iframe[src*="youtube.com/embed/"]').forEach(frame => {
  const id = (frame.src.match(/embed\/([\w-]{11})/) || [])[1];
  if (!id) return;
  const title = frame.title || "Play video";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "yt";
  btn.setAttribute("aria-label", "Play: " + title);
  const img = document.createElement("img");
  img.alt = "";
  img.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  // Some videos have no full-size thumbnail; YouTube then sends a tiny grey one, so fall back.
  img.addEventListener("load", () => { if (img.naturalWidth <= 120) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }, { once: true });
  btn.append(img);
  btn.insertAdjacentHTML("beforeend",
    '<svg class="yt-play" viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3S12.7.3 7.4 1.7a8.5 8.5 0 0 0-6 6C0 13 0 24 0 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.6-1.4a8.5 8.5 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg>');
  btn.addEventListener("click", () => {
    const player = document.createElement("iframe");
    player.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    player.title = title;
    player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    btn.replaceWith(player);
  });
  frame.replaceWith(btn);
});