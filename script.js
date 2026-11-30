// Back-to-top buttons and the scroll-down arrow on the home page.
document.querySelectorAll("[data-top]").forEach(b =>
    b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" })));
  const down = document.querySelector("[data-down]");
  if (down) down.addEventListener("click", () => document.querySelector(".work").scrollIntoView({ behavior: "smooth" }));
  const topBtn = document.querySelector(".top");
  window.addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 600), { passive: true });
  