(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  $("#year").textContent = new Date().getFullYear();

  // Scroll progress bar
  const bar = $("#progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (scrollY / max) * 100 + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active dock link + panel "in" state (drives skill bars)
  const links = $$(".dock a");
  const setActive = id => links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      setActive(e.target.id);
      e.target.classList.add("in");
      const a = $(`.dock a[href="#${e.target.id}"]`);
      a && a.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach(s => io.observe(s));

  // 3D hero tilt that follows the pointer
  const stage = $("#stage");
  if (stage && !reduce && matchMedia("(hover: hover)").matches) {
    addEventListener("pointermove", e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      stage.style.setProperty("--ry", x * 24 + "deg");
      stage.style.setProperty("--rx", -y * 18 + "deg");
    }, { passive: true });
  }
})();
