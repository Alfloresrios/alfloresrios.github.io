/* Alfredo Flores · tarjeta y portafolio */
(() => {
  // ── Datos que pueden cambiar ─────────────────────────────
  const WHATSAPP = "522213226886";
  const MENSAJE = "Hola Alfredo, vi tu tarjeta digital y me gustaría platicar sobre un proyecto.";
  const LINKEDIN = "https://www.linkedin.com/in/alfloresrios/";

  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAJE)}`;
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener"; });

  const li = document.querySelector("[data-linkedin]");
  if (li && LINKEDIN) { li.href = LINKEDIN; li.hidden = false; } else if (li) li.remove();

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Videos: solo se reproducen cuando están a la vista ───
  const videos = document.querySelectorAll("video[data-auto]");
  if (!quieto && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) {
          if (v.preload === "none") { v.preload = "auto"; v.load(); }
          v.play().catch(() => {});
        } else v.pause();
      });
    }, { rootMargin: "120px 0px", threshold: 0.25 });
    videos.forEach(v => io.observe(v));
  }

  // ── Aparición suave al bajar ─────────────────────────────
  if (!quieto && "IntersectionObserver" in window) {
    const bloques = document.querySelectorAll(".cabeza, .caso, .tarjeta-p, .servicio, .pasos, .sobre, .cierre");
    const io2 = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io2.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    bloques.forEach(b => { b.classList.add("aparece"); io2.observe(b); });
  }
})();
