/* Alfredo Flores · tarjeta y portafolio */
(() => {
  // ── Datos que pueden cambiar ─────────────────────────────
  const WHATSAPP = "522213226886";
  const CORREO = "alfloresrios2003@gmail.com";
  const MENSAJE = "Hola Alfredo, vi tu página y me gustaría platicar sobre un proyecto.";
  const LINKEDIN = "https://www.linkedin.com/in/alfloresrios/";

  const wa = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(MENSAJE); a.target = "_blank"; a.rel = "noopener"; });

  const li = document.querySelector("[data-linkedin]");
  if (li && LINKEDIN) li.href = LINKEDIN; else if (li) li.remove();

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Cotizador: botones "Cotizar" marcan el servicio y bajan al formulario ──
  const form = document.querySelector("[data-cotizador]");
  const casillas = form ? [...form.querySelectorAll('input[type="checkbox"]')] : [];
  document.querySelectorAll("[data-cotizar]").forEach(a => {
    a.addEventListener("click", () => {
      const v = a.dataset.cotizar;
      const c = casillas.find(x => x.value === v || v.startsWith(x.value) || x.value.startsWith(v));
      const extra = { "Página web nueva": "Desarrollo web", "App o prototipo": "Apps y prototipos", "Cortometraje animado": "Animación con IA", "Sesión de consultoría en IA": "Consultoría en IA" }[v];
      const objetivo = c || casillas.find(x => x.value === extra);
      if (objetivo) objetivo.checked = true;
    });
  });

  const armar = () => {
    const elegidos = casillas.filter(x => x.checked).map(x => x.value);
    const quien = form.quien.value.trim(), detalle = form.detalle.value.trim();
    let t = "Hola Alfredo, me gustaría una cotización";
    if (quien) t = `Hola Alfredo, soy ${quien}. Me gustaría una cotización`;
    t += elegidos.length ? ` de: ${elegidos.join(", ")}.` : ".";
    if (detalle) t += `\n\n${detalle}`;
    return t;
  };
  if (form) {
    form.addEventListener("submit", e => { e.preventDefault(); window.open(wa(armar()), "_blank", "noopener"); });
    const correo = form.querySelector("[data-correo]");
    correo.addEventListener("click", () => {
      correo.href = `mailto:${CORREO}?subject=${encodeURIComponent("Cotización · Alfredo Flores")}&body=${encodeURIComponent(armar())}`;
    });
  }

  // ── Barra de "Cotizar" en celular: aparece después de la portada ──
  const barra = document.querySelector(".barra-movil");
  const portada = document.querySelector(".tarjeta");
  const cierre = document.querySelector("#cotizar");
  if (barra && "IntersectionObserver" in window) {
    let pasoPortada = false, enCierre = false;
    const pinta = () => barra.classList.toggle("visible", pasoPortada && !enCierre);
    new IntersectionObserver(([e]) => { pasoPortada = !e.isIntersecting && e.boundingClientRect.top < 0; pinta(); }).observe(portada);
    new IntersectionObserver(([e]) => { enCierre = e.isIntersecting; pinta(); }, { threshold: 0.15 }).observe(cierre);
  }

  // ── Menú: marca la sección en la que va ──
  const enlaces = [...document.querySelectorAll(".nav a")];
  const secciones = [...document.querySelectorAll("main > section[id]")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        enlaces.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id));
        const act = enlaces.find(a => a.classList.contains("activo"));
        if (act && act.parentElement.scrollWidth > act.parentElement.clientWidth) act.scrollIntoView({ block: "nearest", inline: "center" });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach(s => io.observe(s));
    addEventListener("scroll", () => { if (scrollY < 300) enlaces.forEach(a => a.classList.remove("activo")); }, { passive: true });
  }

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
    const bloques = document.querySelectorAll(".cabeza, .servicio, .plan, .por-pieza, .flujo, .beneficios, .ia-promesa, .caso, .tarjeta-p, .pasos, .sobre, .faq, .cierre");
    const io2 = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io2.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    bloques.forEach(b => { b.classList.add("aparece"); io2.observe(b); });
  }
})();
