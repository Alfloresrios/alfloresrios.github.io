/* Alfredo Flores, tarjeta y portafolio */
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
  let auto = "";
  document.querySelectorAll("[data-cotizar]").forEach(a => {
    a.addEventListener("click", () => {
      const v = a.dataset.cotizar;
      const c = casillas.find(x => x.value === v || v.startsWith(x.value) || x.value.startsWith(v));
      const extra = { "Página sencilla": "Desarrollo web", "Sitio profesional": "Desarrollo web", "Sitio interactivo": "Desarrollo web", "Reel editado": "Producción audiovisual", "Cápsula animada con IA": "Animación con IA", "Sesión de grabación": "Producción audiovisual", "App, videojuego o cortometraje": "Apps y prototipos", "Sesión de consultoría en IA": "Consultoría en IA" }[v];
      const objetivo = c || casillas.find(x => x.value === extra);
      // Solo un plan a la vez
      if (v.startsWith("Plan ")) casillas.forEach(x => { if (x.value.startsWith("Plan ")) x.checked = false; });
      if (objetivo) objetivo.checked = true;
      // En las piezas sueltas, el mensaje dice cuál eligió
      if (extra && form && (!form.detalle.value.trim() || form.detalle.value === auto)) form.detalle.value = auto = `Me interesa: ${v}.`;
    });
  });

  const armar = () => {
    const elegidos = casillas.filter(x => x.checked).map(x => x.value);
    const quien = form.quien.value.trim(), detalle = form.detalle.value.trim();
    let t = "Hola Alfredo, me gustaría una cotización";
    if (quien) t = `Hola Alfredo, soy ${quien}. Me gustaría una cotización`;
    t += elegidos.length ? ` de: ${elegidos.join(", ")}.` : ".";
    if (detalle) t += `\n\n${detalle}`;
    if (form.codigo.value) t += `\n\nCódigo de descuento: ${form.codigo.value}`;
    return t;
  };
  if (form) {
    form.addEventListener("submit", e => { e.preventDefault(); window.open(wa(armar()), "_blank", "noopener"); });
    const correo = form.querySelector("[data-correo]");
    correo.addEventListener("click", () => {
      correo.href = `mailto:${CORREO}?subject=${encodeURIComponent("Cotización para Alfredo Flores")}&body=${encodeURIComponent(armar())}`;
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

  // ── Títulos: palabra por palabra ─────────────────────────
  const dividir = el => {
    let w = 0;
    const recorre = nodo => {
      [...nodo.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(parte => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) { frag.append(" "); return; }
            const a = document.createElement("span"); a.className = "palabra";
            const b = document.createElement("span"); b.textContent = parte; b.style.setProperty("--w", w++);
            a.append(b); frag.append(a);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) recorre(n);
      });
    };
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    recorre(el);
    el.classList.add("dividido");
  };

  if (!quieto) {
    const h1 = document.querySelector(".tarjeta h1");
    if (h1) { dividir(h1); requestAnimationFrame(() => setTimeout(() => h1.classList.add("listo"), 350)); }
    document.querySelectorAll(".cabeza h2, .cierre h2").forEach(dividir);
  }

  // ── Escalonado en rejillas ───────────────────────────────
  [".servicios", ".planes", ".rejilla", ".beneficios", ".faq", ".flujo", ".por-pieza ul"].forEach(sel => {
    document.querySelectorAll(sel).forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--i", i)));
  });

  // ── Herramientas en marquesina ───────────────────────────
  const herr = document.querySelector(".herramientas");
  if (herr && !quieto) {
    const marco = document.createElement("div"); marco.className = "marquesina";
    const pista = document.createElement("div"); pista.className = "pista";
    herr.replaceWith(marco); marco.append(pista);
    const copia = herr.cloneNode(true); copia.setAttribute("aria-hidden", "true");
    pista.append(herr, copia);
  }

  // ── Progreso de lectura y foto con paralaje ──────────────
  const prog = document.querySelector(".progreso");
  const foto = document.querySelector(".tarjeta-foto img");
  let pend = false;
  const alDesplazar = () => {
    pend = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (foto && !quieto && scrollY < innerHeight * 1.2) foto.style.setProperty("--py", (scrollY * 0.12).toFixed(1) + "px");
  };
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(alDesplazar); } }, { passive: true });
  alDesplazar();

  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // ── Currículum: años y puestos ───────────────────────────
  // El mouse da una vista previa del año; el clic lo deja fijo. Cada puesto se abre al tocarlo.
  const cv = document.querySelector("[data-cv]");
  if (cv) {
    const filas = [...cv.querySelectorAll(".cv-fila")], premios = [...cv.querySelectorAll(".cv-premios li")];
    const botones = [...cv.querySelectorAll("[data-anio]")], aviso = cv.querySelector("[data-cv-aviso]");
    const inicio = aviso.textContent; let fijo = 0;
    const en = (el, y) => +el.dataset.ini < y + 1 && +el.dataset.fin > y;
    const ver = y => {
      cv.classList.toggle("con-anio", !!y);
      [...filas, ...premios].forEach(f => f.classList.toggle("activo", !!y && en(f, y)));
      botones.forEach(b => { b.classList.toggle("activo", +b.dataset.anio === y); b.setAttribute("aria-pressed", +b.dataset.anio === fijo); });
      cv.style.setProperty("--y", y ? y - 2019 : 0);
      aviso.innerHTML = y ? `<b>${y}</b> ${[...new Set(filas.filter(f => en(f, y)).map(f => f.dataset.corto.replace("Instituto ", "")))].join(", ")}` : inicio;
    };
    botones.forEach(b => {
      const y = +b.dataset.anio;
      b.addEventListener("click", () => { fijo = fijo === y ? 0 : y; ver(fijo); });
      if (fino) b.addEventListener("pointerenter", () => ver(y));
    });
    if (fino) cv.querySelector(".cv-regla").addEventListener("pointerleave", () => ver(fijo));
    const abrir = (f, si) => { f.classList.toggle("abierta", si); f.firstElementChild.setAttribute("aria-expanded", si); f.lastElementChild.inert = !si; };
    filas.forEach((f, i) => {
      abrir(f, i === 0);
      f.firstElementChild.addEventListener("click", () => { const si = !f.classList.contains("abierta"); filas.forEach(o => abrir(o, o === f && si)); });
    });
  }

  // ── Planes y servicios: se inclinan hacia el mouse ───────
  // Misma fórmula que la foto del doctor en RhinoKlinic: 9° y 7° (en styles.css, v5) y suavidad .12.
  // La tarjeta bajo el mouse se mueve completa; las vecinas acompañan un poco.
  document.querySelectorAll(".plan, .servicio").forEach(c => c.classList.add("tilt"));
  if (fino && !quieto) document.querySelectorAll(".planes, .servicios").forEach(grupo => {
    const cs = [...grupo.children].map(el => ({ el, tx: 0, ty: 0, b: 0, cx: 0, cy: 0, cb: 0 }));
    const lim = v => Math.max(-1, Math.min(1, v));
    let raf = 0;
    const paso = () => {
      let falta = 0;
      cs.forEach(c => {
        c.cx += (c.tx - c.cx) * .12; c.cy += (c.ty - c.cy) * .12; c.cb += (c.b - c.cb) * .12;
        falta += Math.abs(c.tx - c.cx) + Math.abs(c.ty - c.cy) + Math.abs(c.b - c.cb);
        c.el.style.setProperty("--tx", c.cx.toFixed(3)); c.el.style.setProperty("--ty", c.cy.toFixed(3)); c.el.style.setProperty("--luz", c.cb.toFixed(3));
      });
      raf = falta > .002 ? requestAnimationFrame(paso) : 0;
    };
    const mover = () => { if (!raf) raf = requestAnimationFrame(paso); };
    grupo.addEventListener("pointermove", e => {
      cs.forEach(c => {
        const r = c.el.getBoundingClientRect(), dentro = c.el.contains(e.target), f = dentro ? 1 : .3;
        c.tx = lim((e.clientX - r.left - r.width / 2) / (r.width * .5)) * f;
        c.ty = lim((e.clientY - r.top - r.height / 2) / (r.height * .5)) * f;
        c.b = dentro ? 1 : 0;
      });
      mover();
    });
    grupo.addEventListener("pointerleave", () => { cs.forEach(c => { c.tx = c.ty = c.b = 0; }); mover(); });
  });

  if (fino && !quieto) {
    // ── Tarjetas que se inclinan con el cursor ─────────────
    document.querySelectorAll(".tarjeta-p, .beneficios > div, .flujo li, .por-pieza a").forEach(el => {
      el.classList.add("inclina");
      const fuerza = el.matches(".tarjeta-p") ? 5 : 8;
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("activa");
        el.style.setProperty("--ry", ((x - .5) * fuerza).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((.5 - y) * fuerza).toFixed(2) + "deg");
        el.style.setProperty("--ty", "-4px");
        el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("activa");
        ["--rx", "--ry", "--ty"].forEach(v => el.style.removeProperty(v));
      });
    });

    // ── Botones magnéticos ─────────────────────────────────
    document.querySelectorAll(".btn-grande, .barra .btn, .cierre .btn").forEach(b => {
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.classList.add("iman");
        b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 10}px, ${((e.clientY - r.top) / r.height - .5) * 8}px)`;
      });
      b.addEventListener("pointerleave", () => { b.classList.remove("iman"); b.style.transform = ""; });
    });

    // ── Foco de luz en secciones oscuras ───────────────────
    document.querySelectorAll(".ia, .cierre").forEach(sec => {
      sec.addEventListener("pointermove", e => {
        const r = sec.getBoundingClientRect();
        sec.classList.add("foco");
        sec.style.setProperty("--fx", (e.clientX - r.left) + "px");
        sec.style.setProperty("--fy", (e.clientY - r.top) + "px");
      });
      sec.addEventListener("pointerleave", () => sec.classList.remove("foco"));
    });
  }

  // ── Aparición suave al bajar ─────────────────────────────
  if (!quieto && "IntersectionObserver" in window) {
    const bloques = document.querySelectorAll(".cabeza > :not(h2), .cabeza h2, .cierre h2, .servicio, .plan, .extras, .cupon, .por-pieza, .flujo, .beneficios > div, .ia-promesa, .caso, .tarjeta-p, .pasos, .cv, .redes, .faq details, .cierre");
    const io2 = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); io2.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    bloques.forEach(b => { b.classList.add("aparece"); io2.observe(b); });
  }
})();
