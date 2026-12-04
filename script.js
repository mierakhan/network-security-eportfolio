(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Scroll progress bar
  const bar = $("#progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();

  // Active dock link (keeps the active item visible inside the dock on small screens)
  const dock = $("#dock");
  const links = $$(".dock a");
  const setActive = id => {
    links.forEach(a => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      if (on && dock && dock.scrollWidth > dock.clientWidth) {
        dock.scrollTo({ left: a.offsetLeft - dock.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
      }
    });
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      setActive(e.target.id);
      e.target.classList.add("in");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach(s => io.observe(s));

  // Hero 3D tilt (pointer devices only, throttled with requestAnimationFrame)
  const stage = $("#stage");
  if (stage && !reduce && matchMedia("(hover: hover)").matches) {
    let raf = 0, nx = 0, ny = 0;
    const apply = () => {
      stage.style.setProperty("--ry", nx * 18 + "deg");
      stage.style.setProperty("--rx", -ny * 12 + "deg");
      raf = 0;
    };
    addEventListener("pointermove", e => {
      nx = e.clientX / innerWidth - 0.5;
      ny = e.clientY / innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    document.addEventListener("pointerleave", () => { nx = ny = 0; apply(); });
  }

  // Card spotlight: soft highlight follows the pointer
  if (matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", e => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }
})();
