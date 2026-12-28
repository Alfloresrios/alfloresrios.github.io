/* Alfredo Flores, detalle de planes y piezas + código de descuento
   Las cantidades son POR MARCA y salen de AF-2026-007 (propuesta de dos marcas ÷ 2). */
(() => {
  // ── Códigos de descuento ─────────────────────────────────
  // La clave es el SHA-256 del código en mayúsculas, para que no se lea en el código fuente.
  // Ejemplo: "ab12…": { pct: 10, texto: "10% menos en su primer mes" }
  // Un código que no esté aquí NO se rechaza: viaja en el mensaje y Alfredo lo confirma.
  const CODIGOS = {};

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pesos = n => "$" + Math.round(n).toLocaleString("en-US");
  const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

  // n: nombre, c: etiqueta corta del calendario, m: miniatura del formato
  const TIPOS = {
    cal: { n: "Calendario", c: "Plan", d: "Le mando qué se publica cada día y usted lo aprueba por WhatsApp." },
    pub: { n: "Post", c: "Post", m: "post", d: "Una imagen o un carrusel, con diseño y texto listos." },
    reel: { n: "Reel", c: "Reel", m: "reel", d: "Video corto y vertical: un consejo, una duda común o un servicio." },
    his: { n: "Historia", c: "Historia", m: "his", d: "Dura 24 horas. Sirve para preguntar, avisar y platicar con su gente." },
    ani: { n: "Animación", c: "Animación", m: "ani", d: "Explica con animación hecha con IA lo que no se puede ver." },
    ses: { n: "Grabación", c: "Grabación", m: "ses", d: "Medio día con equipo, en su espacio. Sale el material de los siguientes videos." },
    web: { n: "Su página", c: "Página", m: "web", d: "Usted me avisa, yo lo cambio. Queda en 1 a 2 días." },
    rep: { n: "Reporte", c: "Reporte", d: "Cuántas personas lo vieron y cuántos mensajes llegaron." },
    msj: { n: "Mensajes", c: "Mensajes", m: "msj", d: "Contesto mensajes y comentarios, y los llevo a WhatsApp." }
  };
  const VISTA = { post: "0 0 92 100", web: "0 0 146 100", msj: "0 0 92 62" };
  const icono = (n, c = "ic") => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  const rango = (hasta) => Array.from({ length: 28 }, (_, i) => i + 1).filter(d => (d - 1) % 7 < hasta);
  const ACUERDOS = ["Plazo de 6 meses. Después, mes a mes, con 30 días de aviso.", "Pago del día 1 al 5. Si paga 11 meses juntos, recibe 12.", "Cuentas, página y archivos siempre a su nombre."];

  const PLANES = {
    esencial: {
      nombre: "Esencial", titulo: "Que todo funcione, sin preocuparse.", precio: 2900, base: "Una marca con una página", cotizar: "Plan Esencial", clase: "",
      dias: { msj: rango(5), web: [10], rep: [26] },
      semanas: [["Reviso que todo funcione", "Página, respaldo, portadas y datos."], ["Usted pide un cambio", "Un horario, un texto o una foto."], ["Nadie se queda sin respuesta", "Mensajes y comentarios, de lunes a viernes."], ["Le cuento cómo va", "Un reporte corto del mes."]],
      partes: [["msj", "L–V", "Mensajes y comentarios", "De Facebook e Instagram"], ["web", "2 h", "Cambios en su página", "Horarios, textos y fotos"], ["rep", "1", "Reporte corto", "Cómo va su página y sus redes"], ["seg", "", "Página segura y con respaldo", "Si se cae, la atiendo el mismo día"], ["lap", "", "Portadas, perfil y datos al día", "En sus redes"], ["no", "✕", "Posts nuevos", "Vienen desde Presencia"]],
      empieza: ["Platicamos y le mando la propuesta por escrito.", "Me da acceso como administrador. Nunca le pido su contraseña.", "Empiezo a cuidar su página y sus mensajes."],
      pido: ["Avisarme de novedades: horarios, cursos, vacaciones."]
    },
    presencia: {
      nombre: "Presencia", titulo: "Que sus clientes lo vean cada semana.", precio: 5500, base: "Una marca, en Facebook e Instagram", cotizar: "Plan Presencia", clase: "azul",
      dias: { msj: rango(5), cal: [1], pub: [3, 5, 10, 12, 17, 19, 24, 26], his: [4, 11, 18, 25], reel: [16], rep: [26] },
      semanas: [["Le mando el calendario", "Usted lo aprueba por WhatsApp."], ["Posts e historias", "Dos posts y una historia por semana."], ["El Reel del mes", "Un consejo, un servicio o una duda común."], ["Le cuento cómo le fue", "Cuántos lo vieron y cuántos escribieron."]],
      partes: [["pub", "8", "Posts", "Dos por semana, en Facebook e Instagram"], ["reel", "1", "Reel", "Con guion, edición y subtítulos"], ["his", "4", "Historias", "Una por semana"], ["cal", "1", "Calendario del mes", "Usted lo aprueba antes de publicar"], ["rep", "1", "Reporte", "Alcance y mensajes del mes"], ["msj", "L–V", "Todo lo de Esencial", "Mensajes, cambios y página al día"]],
      empieza: ["Platicamos y le mando la propuesta por escrito.", "Me da acceso como administrador. Nunca le pido su contraseña.", "En una semana ve su primer calendario."],
      pido: ["Aprobar el calendario: unos 10 minutos al mes.", "Avisarme de novedades: horarios, cursos, vacaciones.", "Si es consultorio, revisar lo clínico antes de publicar."]
    },
    expansion: {
      nombre: "Expansión", titulo: "Crecer con video propio y estrategia.", precio: 13900, base: "Una marca, en Facebook, Instagram y TikTok", cotizar: "Plan Expansión", clase: "naranja",
      dias: { msj: rango(6), cal: [1], pub: [3, 5, 6, 10, 12, 13, 17, 19, 20, 24, 26, 27], his: [2, 4, 6, 9, 11, 13, 16, 18, 20, 23, 25, 27], reel: [4, 11, 18, 25], ani: [8, 22], ses: [15], web: [9], rep: [26] },
      semanas: [["Plan y calendario", "Qué se publica, dónde y para qué."], ["Video y animación", "Un video por semana y la primera animación."], ["Grabamos en su espacio", "Medio día, con equipo."], ["Nos reunimos", "Vemos resultados y lo que sigue."]],
      partes: [["pub", "12", "Posts", "Tres por semana, en sus tres redes"], ["reel", "4", "Reels", "Uno por semana, también en TikTok"], ["ses", "1", "Sesión de grabación", "Medio día, con equipo"], ["ani", "2", "Animaciones cortas con IA", "Para explicar lo difícil"], ["his", "12", "Historias", "Tres por semana"], ["rep", "1", "Reporte y reunión", "Con su plan de marketing"], ["msj", "L–S", "Mensajes y comentarios", "También los sábados"], ["web", "4 h", "Cambios y mejoras a su página", "En total, cada mes"], ["dis", "2", "Diseños para banners o impresos", "Cuando los necesite"]],
      empieza: ["Platicamos y le mando la propuesta por escrito.", "Me da acceso como administrador. Nunca le pido su contraseña.", "En una semana ve su plan y su primer calendario."],
      pido: ["Aprobar el calendario: unos 10 minutos al mes.", "Medio día para grabar y una reunión al mes.", "Si es consultorio, revisar lo clínico antes de publicar."]
    }
  };

  // Segunda marca: base + extra = precio de lista de la propuesta de dos marcas (AF-2026-007)
  const EXTRAS = {
    esencial: [["Otra marca", "+$2,100", "al mes"], ["TikTok", "Desde Presencia", ""], ["Hora extra", "$350", "por hora"], ["Otro Reel", "$1,000", "cada uno"]],
    presencia: [["Otra marca", "+$4,000", "al mes"], ["TikTok", "+$1,500", "al mes, por marca"], ["Hora extra", "$350", "por hora"], ["Otro Reel", "$1,000", "cada uno"]],
    expansion: [["Otra marca", "+$6,100", "al mes"], ["TikTok", "Ya incluido", ""], ["Hora extra", "$350", "por hora"], ["Otra grabación", "$4,000", "o más, según el día"]]
  };

  const WEB_PIDO = ["Su logotipo y sus fotos, si los tiene.", "Sus datos: servicios, horarios y ubicación.", "Aprobar el diseño antes de programarlo."];
  const WEB_NO = ["Dominio y servicios externos: se pagan aparte, a su nombre.", "Cuidado mensual: viene en el plan Esencial."];
  const PIEZAS = {
    sencilla: { nombre: "Página sencilla", titulo: "Lo indispensable, en una sola página.", precio: "$6,500", incluye: ["Quién es, qué ofrece y dónde está", "Botón de WhatsApp y mapa", "Se ve bien en celular y computadora"], pasos: [["Platicamos", "Qué hace y a quién quiere llegar."], ["Diseño", "Le enseño cómo se va a ver."], ["Programación", "A la medida, sin plantillas."], ["Publicación", "La revisa, y sale a su nombre."]], pido: WEB_PIDO, no: WEB_NO },
    profesional: { nombre: "Sitio profesional", titulo: "Para consultorios y negocios con varios servicios.", precio: "$12,000", incluye: ["Hasta 6 secciones", "Citas por WhatsApp o enlace a su agenda", "Preparado para aparecer en Google", "Dos rondas de cambios"], pasos: [["Platicamos", "Servicios, clientes y dudas frecuentes."], ["Diseño", "Ve las pantallas antes de programar."], ["Programación", "A la medida, para celular y computadora."], ["Cambios", "Dos rondas incluidas."], ["Publicación", "Con su dominio y a su nombre."]], pido: WEB_PIDO, no: WEB_NO },
    interactivo: { nombre: "Sitio interactivo", titulo: "Cuando su página tiene que explicar algo especial.", precio: "Desde $22,000", incluye: ["Animación o modelos en 3D", "Orientadores y buscadores propios", "Más secciones o idiomas"], pasos: [["Platicamos", "Qué debe entender quien lo visita."], ["Prototipo", "Prueba la idea antes de construirla."], ["Diseño y 3D", "Pantallas, modelos y movimiento."], ["Programación", "Rápida, también en celular."], ["Publicación", "Con su dominio y a su nombre."]], pido: WEB_PIDO, no: WEB_NO },
    reel: { nombre: "Reel editado", titulo: "Usted graba, yo lo dejo listo.", precio: "$1,000", incluye: ["Edición en vertical", "Subtítulos", "Listo para publicar"], pasos: [["Me manda su material", "Desde su celular está bien."], ["Edición", "Corte, ritmo y subtítulos."], ["Lo revisa", "Y me dice si ajustamos algo."], ["Entrega", "El archivo final es suyo."]], pido: ["Sus videos, en la mejor calidad que tenga.", "Decirme qué quiere comunicar."], no: ["Grabación: se agrega con una sesión."] },
    capsula: { nombre: "Cápsula animada con IA", titulo: "Una idea difícil, explicada en un minuto.", precio: "Desde $3,500", incluye: ["Hasta 60 segundos", "Guion y voz", "Animación y subtítulos"], pasos: [["El tema", "Qué quiere que se entienda."], ["Guion", "Usted lo aprueba antes de animar."], ["Animación y voz", "Hecha con IA, con revisión humana."], ["Entrega", "Lista para redes o para su sala de espera."]], pido: ["Revisar que el contenido sea correcto.", "Su logotipo, si quiere que aparezca."], no: ["Cortometrajes más largos: se cotizan aparte."] },
    grabacion: { nombre: "Sesión de grabación", titulo: "Medio día en su espacio, con equipo.", precio: "Desde $4,000", incluye: ["Medio día de grabación en Puebla", "Lista de tomas preparada antes", "El material grabado"], pasos: [["Planeamos", "Qué se graba y quién sale."], ["Preparo la lista", "Para no perder tiempo ese día."], ["Grabamos", "Medio día en su espacio."], ["Le entrego el material", "Listo para editarse."]], pido: ["Un espacio tranquilo y con buena luz.", "Permiso por escrito de quien aparezca."], no: ["Edición: va aparte, desde $1,000 por Reel."] },
    consultoria: { clase: "noche", nombre: "Consultoría en IA", titulo: "Salga sabiendo qué usar y por dónde empezar.", precio: "$1,200", incluye: ["Sesión de 90 minutos", "Plan de acción por escrito"], pasos: [["Me cuenta su día", "Qué le quita más tiempo."], ["Vemos herramientas", "Las que sirven para su caso."], ["Las probamos", "Con un ejemplo suyo."], ["Plan por escrito", "Qué hacer primero y qué no."]], pido: ["Una o dos tareas que quiera resolver."], no: ["Suscripciones a herramientas: las paga usted directo."] },
    app: { nombre: "App, videojuego o cortometraje", titulo: "Un proyecto con su propio alcance.", precio: "Se cotiza", incluye: ["Cotización sin costo", "Alcance y fechas por escrito", "Avances que puede ver y probar"], pasos: [["Platicamos", "La idea y para quién es."], ["Alcance", "Qué entra, qué no y cuánto cuesta."], ["Prototipo o guion", "Lo ve antes de producir."], ["Producción", "Con avances para revisar."], ["Entrega", "Archivos y accesos a su nombre."]], pido: ["Contarme la idea, aunque esté en borrador."], no: ["Cuentas de tiendas de apps y servicios externos."] }
  };
  // Pestañas dentro del detalle
  const GRUPOS = [{ esencial: "Esencial", presencia: "Presencia", expansion: "Expansión" }, { sencilla: "Sencilla", profesional: "Profesional", interactivo: "Interactivo" }];
  const COTIZAR = { sencilla: "Página sencilla", profesional: "Sitio profesional", interactivo: "Sitio interactivo", reel: "Reel editado", capsula: "Cápsula animada con IA", grabacion: "Sesión de grabación", consultoria: "Sesión de consultoría en IA", app: "App, videojuego o cortometraje" };

  // ── Precios con brillitos: se descubren al tocarlos ──────
  const velos = [];
  document.querySelectorAll(".plan [data-monto]").forEach(monto => {
    const plan = monto.closest(".plan"), nombre = plan.querySelector(".plan-n").firstChild.textContent.trim();
    const caja = document.createElement("span"); caja.className = "precio-caja";
    monto.replaceWith(caja); caja.append(monto);
    monto.classList.add("velado"); monto.setAttribute("aria-hidden", "true");
    const boton = document.createElement("button");
    boton.type = "button"; boton.className = "velo"; boton.setAttribute("aria-label", `Ver el precio de ${nombre}`);
    boton.innerHTML = "<canvas></canvas><span>Ver precio</span>";
    caja.append(boton);

    const lienzo = boton.firstChild, ctx = lienzo.getContext("2d");
    const tono = plan.matches(".completo") ? ["#FF6B1A", "#FF9452", "#D9530A"] : plan.matches(".recomendado") ? ["#FFFFFF", "#CFDBFF", "#FFC9A6"] : ["#12151C", "#5F6779", "#2D5BFF"];
    let an = 0, al = 0, estallo = 0, cuadro = 0, visible = false, px = 0, py = 0;
    const azar = (a, b) => a + Math.random() * (b - a);
    const nuevo = () => ({ x: azar(.02, .98), y: azar(.08, .92), r: azar(.9, 3.4), f: azar(0, 6.3), v: azar(1.6, 3.8), dx: azar(-.012, .012), dy: azar(-.02, .02), c: tono[Math.floor(azar(0, 3))], e: Math.random() < .45 });
    const chispas = Array.from({ length: 95 }, nuevo);
    const medir = () => {
      const k = Math.min(devicePixelRatio || 1, 2); an = lienzo.clientWidth; al = lienzo.clientHeight;
      lienzo.width = an * k; lienzo.height = al * k; ctx.setTransform(k, 0, 0, k, 0, 0);
    };
    const estrella = (x, y, r) => {
      ctx.beginPath(); ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    };
    const dibujar = t => {
      cuadro = 0; const s = t / 1000, p = estallo ? Math.min((t - estallo) / 650, 1) : 0;
      ctx.clearRect(0, 0, an, al);
      chispas.forEach(c => {
        let x = ((c.x + c.dx * s) % 1 + 1) % 1 * an, y = ((c.y + c.dy * s) % 1 + 1) % 1 * al;
        let brillo = .25 + .75 * Math.abs(Math.sin(c.f + s * c.v));
        if (p) { const q = 1 - (1 - p) * (1 - p), g = Math.hypot(x - px, y - py) || 1; x += (x - px) / g * 46 * q; y += (y - py) / g * 34 * q; brillo *= 1 - p; }
        ctx.globalAlpha = brillo; ctx.fillStyle = c.c;
        if (c.e) estrella(x, y, c.r * 2); else { ctx.beginPath(); ctx.arc(x, y, c.r * .55, 0, 6.3); ctx.fill(); }
      });
      if (p >= 1) { boton.remove(); return; }
      if (visible && !quieto || estallo) cuadro = requestAnimationFrame(dibujar);
    };
    const andar = () => { if (!cuadro) cuadro = requestAnimationFrame(dibujar); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && boton.isConnected) { if (lienzo.clientWidth !== an) medir(); andar(); } }).observe(boton);
    addEventListener("resize", () => { if (boton.isConnected) { medir(); andar(); } });

    const revelar = e => {
      if (estallo || !boton.isConnected) return;
      const r = lienzo.getBoundingClientRect();
      px = e && e.clientX ? e.clientX - r.left : an / 2; py = e && e.clientY ? e.clientY - r.top : al / 2;
      const teclado = document.activeElement === boton;
      caja.classList.add("visto"); monto.classList.remove("velado"); monto.removeAttribute("aria-hidden");
      if (teclado) { monto.tabIndex = -1; monto.focus({ preventScroll: true }); }
      if (quieto) { boton.remove(); return; }
      estallo = performance.now(); boton.disabled = true; andar();
      setTimeout(() => boton.remove(), 900);
    };
    boton.addEventListener("click", revelar);
    velos.push(revelar);
  });

  // ── Código de descuento ──────────────────────────────────
  const cupon = document.querySelector("[data-cupon]");
  const cot = document.querySelector("[data-cotizador]");
  let codigo = "", desc = null;
  const precioFinal = n => desc ? n * (1 - desc.pct / 100) : n;
  const precioHTML = n => (desc ? `<s>${pesos(n)}</s> ` : "") + `<b>${pesos(precioFinal(n))}</b> al mes`;

  const pintaCupon = () => {
    const aviso = cupon.querySelector("[data-cupon-aviso]");
    cupon.classList.toggle("puesto", !!codigo);
    cupon.querySelector("[data-cupon-valor]").textContent = codigo;
    aviso.textContent = !codigo ? "" : desc ? `${desc.texto}. Ya se ve en los planes.` : "Va en su mensaje. Lo reviso y se lo confirmo en la cotización.";
    aviso.classList.remove("mal");
    if (cot) {
      cot.codigo.value = codigo;
      const c = cot.querySelector("[data-codigo-chip]");
      c.hidden = !codigo; c.querySelector("b").textContent = codigo;
    }
    document.querySelectorAll("[data-precio]").forEach(p => { p.querySelector("[data-monto]").innerHTML = precioHTML(+p.dataset.precio); });
  };
  const huella = async t => {
    if (!crypto.subtle) return "";
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  };
  const quitar = () => { codigo = ""; desc = null; pintaCupon(); };
  if (cupon) {
    cupon.addEventListener("submit", async e => {
      e.preventDefault();
      const v = cupon.codigo.value.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 20);
      if (v.length < 3) {
        const a = cupon.querySelector("[data-cupon-aviso]");
        a.textContent = "Escriba su código completo, con letras o números."; a.classList.add("mal");
        cupon.codigo.focus(); return;
      }
      desc = CODIGOS[await huella(v)] || null; codigo = v; pintaCupon(); if (desc) velos.forEach(f => f());
      cupon.querySelector("[data-cupon-quitar]").focus();
    });
    cupon.querySelector("[data-cupon-quitar]").addEventListener("click", () => { quitar(); cupon.codigo.value = ""; cupon.codigo.focus(); });
    if (cot) cot.querySelector("[data-codigo-chip] button").addEventListener("click", () => { quitar(); cupon.codigo.value = ""; });
  }

  // ── Hoja de detalle ──────────────────────────────────────
  const hoja = document.querySelector("#detalle");
  if (!hoja || !hoja.showModal) return;
  const $ = s => hoja.querySelector(s);
  const cuerpo = $("[data-hoja-cuerpo]"), pestanas = $("[data-hoja-planes]"), cta = $("[data-hoja-cta]");
  let actual = "", origen = null, reloj = 0, filtro = null, semana = 0, dia = 0, previa = null;

  const lista = (xs, cls) => `<ul class="${cls}">${xs.map(x => `<li>${x}</li>`).join("")}</ul>`;

  const htmlPlan = p => {
    const celdas = Array.from({ length: 28 }, (_, i) => {
      const d = i + 1, t = Object.keys(p.dias).filter(k => p.dias[k].includes(d)), ver = t.filter(k => k !== "msj");
      const nombre = `${DIAS[i % 7]}, semana ${Math.floor(i / 7) + 1}: ${t.length ? t.map(k => TIPOS[k].n).join(", ") : "sin actividad"}`;
      return `<button type="button" class="dia${t.length ? "" : " libre"}" data-dia="${d}" style="--d:${i}" aria-label="${nombre}">${ver.map(k => `<i class="t-${k}">${icono(k)}<span>${TIPOS[k].c}</span></i>`).join("")}</button>`;
    }).join("");
    return `
    <div class="mes">
      <div class="mes-cal">
        <h3>Un mes con ${p.nombre}</h3>
        <div class="semanas">${p.semanas.map((s, i) => `<button type="button" data-semana="${i + 1}" aria-pressed="false"><small>Semana ${i + 1}</small><b>${s[0]}</b></button>`).join("")}</div>
        <div class="cal" role="group" aria-label="Calendario de ejemplo"><div class="cal-dias" aria-hidden="true">${DIAS.map(d => `<span>${d[0]}</span>`).join("")}</div><div class="cal-rejilla">${celdas}</div></div>
        <div class="cal-nota"><span data-cal-mini></span><p data-cal-nota aria-live="polite"></p></div>
      </div>
      <div class="mes-lista">
        <h3>Qué incluye</h3>
        <p>${fino ? "Pase el mouse" : "Toque un punto"} para verlo en el calendario.</p>
        <div class="partes">${p.partes.map(([t, n, h, d]) => TIPOS[t]
          ? `<button type="button" data-filtro="${t}" aria-pressed="false"><em class="t-${t}">${icono(t)}</em><span><b>${h}</b><small>${d}</small></span><strong>${n}</strong></button>`
          : `<div class="${t === "no" ? "no" : ""}"><em>${t === "no" ? "✕" : icono(t)}</em><span><b>${h}</b><small>${d}</small></span><strong>${t === "no" ? "" : n}</strong></div>`).join("")}</div>
      </div>
    </div>
    <section class="sumar"><h3>Agregue a su plan</h3><ul>${EXTRAS[actual].map(([a, b, c]) => `<li class="${a === "TikTok" ? "negro" : ""}">${a === "TikTok" ? icono("tik", "tik-logo") : ""}<span>${a}</span><b>${b}</b><small>${c}</small></li>`).join("")}</ul></section>
    <div class="espera">
      <section><h3>Cómo empieza</h3><ol class="ruta">${p.empieza.map((x, i) => `<li style="--d:${i}">${x}</li>`).join("")}</ol></section>
      <section><h3>Lo que le pido</h3>${lista(p.pido, "si")}</section>
      <section><h3>Acuerdos</h3>${lista(ACUERDOS, "si")}${lista(["Los anuncios pagados van aparte, directo a la plataforma."], "nop")}</section>
    </div>`;
  };
  const htmlPieza = p => `
    <div class="pieza">
      <section class="pieza-ruta"><h3>Paso a paso</h3><ol class="ruta larga">${p.pasos.map(([a, b], i) => `<li style="--d:${i}"><b>${a}</b><span>${b}</span></li>`).join("")}</ol></section>
      <div>
        <section><h3>Qué incluye</h3>${lista(p.incluye, "si")}</section>
        <section><h3>Lo que le pido</h3>${lista(p.pido, "si")}</section>
        <section><h3>No incluye</h3>${lista(p.no, "nop")}</section>
      </div>
    </div>
    <p class="hoja-nota">Las fechas de entrega van en su propuesta por escrito. Se paga 50% al iniciar y 50% al entregar.</p>`;

  // Consultoría en IA: por qué importa, por qué la ofrezco y qué la distingue
  const TAREAS = [
    ["Contestar mensajes", "Un asistente prepara la respuesta con sus horarios, precios y tono. Usted la revisa y la envía.", "Un borrador de respuesta para sus tres preguntas más comunes."],
    ["Hacer publicaciones", "De una idea suya salen varios textos y guiones con su estilo, no con frases de máquina.", "Un guion corto listo para grabar."],
    ["Reportes y papeleo", "Resúmenes, formatos y tablas que hoy arma a mano, a partir de sus notas.", "Una plantilla que puede usar al día siguiente."],
    ["Buscar información", "Cómo preguntar, cómo pedir las fuentes y cómo notar cuando la IA se equivoca.", "Una lista corta para verificar cualquier respuesta."]
  ];
  const htmlIA = p => `
    <div class="ia-porque">
      <section class="grande"><p>Por qué es tan importante</p><h3>La IA ya llegó a su negocio. Falta decidir cómo se usa.</h3><span>Bien usada, le devuelve horas cada semana. Mal usada, puede exponer datos de sus clientes o publicar errores con su nombre.</span></section>
      <section><p>Por qué la ofrezco</p><h3>Porque trabajo con ella todos los días.</h3><span>Programo, animo y reviso con varios modelos. Sé dónde ayuda y dónde hay que desconfiar, y prefiero enseñárselo a que dependa de mí.</span></section>
    </div>
    <section class="ia-tareas">
      <h3>¿Qué le quita más tiempo?</h3>
      <div role="group" aria-label="Elegir tarea">${TAREAS.map(([n], i) => `<button type="button" data-tarea="${i}" aria-pressed="${!i}">${n}</button>`).join("")}</div>
      <div class="ia-resp" data-resp aria-live="polite"></div>
    </section>
    <section class="ia-destaca">
      <h3>Por qué destaca</h3>
      <div class="ia-vs">
        <div><p>Un curso en línea</p>${lista(["Ejemplos genéricos", "Muchas herramientas a la vez", "Termina en apuntes"], "nop")}</div>
        <div class="gana"><p>Esta consultoría</p>${lista(["Su propio caso, en vivo", "Solo las herramientas que le sirven", "Termina en un plan por escrito"], "si")}</div>
      </div>
    </section>
    <section class="ia-sesion">
      <h3>Los 90 minutos</h3>
      <ol>${p.pasos.map(([a, b], i) => `<li style="--d:${i}"><b>${a}</b><span>${b}</span></li>`).join("")}</ol>
    </section>
    <p class="hoja-nota">Solo le pido llegar con una o dos tareas que quiera resolver. Las suscripciones a herramientas no están incluidas: las paga usted directo.</p>`;
  const pintaTarea = i => {
    const [, a, b] = TAREAS[i], caja = $("[data-resp]");
    cuerpo.querySelectorAll("[data-tarea]").forEach(x => x.setAttribute("aria-pressed", +x.dataset.tarea === i));
    caja.innerHTML = `<div><small>Cómo ayuda la IA</small><p>${a}</p></div><div><small>Lo que se lleva</small><p>${b}</p></div>`;
  };

  // Calendario, semanas y lista comparten un solo estado: aquí se pintan juntos
  // (el mouse da una vista previa; el clic la deja fija)
  const pinta = () => {
    const p = PLANES[actual]; if (!p) return;
    const v = previa || { filtro, semana, dia }, ve = k => (p.dias[k] || []);
    cuerpo.querySelectorAll("[data-dia]").forEach(b => {
      const d = +b.dataset.dia, sem = Math.ceil(d / 7);
      const si = (!v.filtro || ve(v.filtro).includes(d)) && (!v.semana || sem === v.semana) && (!v.dia || d === v.dia);
      b.classList.toggle("apagado", !si);
      b.classList.toggle("marcado", si && !!(v.filtro || v.dia));
      b.querySelectorAll("i").forEach(i => i.classList.toggle("tenue", !!v.filtro && !i.classList.contains("t-" + v.filtro)));
    });
    cuerpo.querySelectorAll("[data-semana]").forEach(b => {
      const on = +b.dataset.semana === (v.semana || (v.dia ? Math.ceil(v.dia / 7) : 0));
      b.classList.toggle("activa", on); b.setAttribute("aria-pressed", +b.dataset.semana === semana);
    });
    const delDia = v.dia ? Object.keys(p.dias).filter(k => ve(k).includes(v.dia)) : [];
    cuerpo.querySelectorAll("[data-filtro]").forEach(b => {
      b.classList.toggle("activa", b.dataset.filtro === v.filtro || delDia.includes(b.dataset.filtro));
      b.setAttribute("aria-pressed", b.dataset.filtro === filtro);
    });
    let t = "", d = "Mes de ejemplo. Los días exactos los acordamos en su calendario.", tipo = v.filtro;
    if (v.dia) {
      const ver = delDia.filter(k => k !== "msj" || delDia.length === 1); tipo = ver[0];
      t = `${DIAS[(v.dia - 1) % 7]}, semana ${Math.ceil(v.dia / 7)}`;
      d = ver.length ? ver.map(k => ver.length > 1 ? TIPOS[k].n : `${TIPOS[k].n}: ${TIPOS[k].d[0].toLowerCase()}${TIPOS[k].d.slice(1)}`).join(" y ") + (ver.length > 1 ? " el mismo día." : "") : "Día sin actividad programada.";
    } else if (v.filtro) { t = TIPOS[v.filtro].n; d = v.filtro === "rep" && actual === "expansion" ? "Vemos resultados juntos y ajustamos el plan del siguiente mes." : TIPOS[v.filtro].d; }
    else if (v.semana) { t = `Semana ${v.semana}: ${p.semanas[v.semana - 1][0].toLowerCase()}`; d = p.semanas[v.semana - 1][1]; }
    $("[data-cal-nota]").innerHTML = (t ? `<b>${t}</b>` : "") + d;
    const mini = $("[data-cal-mini]"), m = tipo ? (TIPOS[tipo].m || "") : "", clave = m || tipo || "cal";
    if (mini.dataset.ve !== clave) {
      mini.dataset.ve = clave;
      mini.innerHTML = m ? `<svg viewBox="${VISTA[m] || "0 0 62 108"}" aria-hidden="true"><use href="#m-${m}"/></svg>` : icono(clave);
    }
  };
  const parar = () => { clearInterval(reloj); reloj = 0; };
  const recorrer = () => {
    parar(); if (quieto) return;
    reloj = setInterval(() => { semana = semana >= 4 ? 0 : semana + 1; pinta(); if (!semana) parar(); }, 1500);
  };

  const poner = id => {
    parar(); filtro = null; semana = 0; dia = 0; previa = null; actual = id;
    const plan = PLANES[id], p = plan || PIEZAS[id];
    hoja.className = "hoja " + (p.clase || "");
    $("[data-hoja-nombre]").textContent = p.nombre;
    $("[data-hoja-titulo]").textContent = p.titulo;
    const grupo = GRUPOS.find(g => id in g);
    pestanas.hidden = !grupo;
    if (grupo) pestanas.innerHTML = Object.entries(grupo).map(([k, n]) => `<button type="button" data-plan="${k}">${n}</button>`).join("");
    pestanas.querySelectorAll("button").forEach((b, i) => { const on = b.dataset.plan === id; b.setAttribute("aria-pressed", on); if (on) pestanas.style.setProperty("--pos", i); });
    $("[data-hoja-precio]").innerHTML = plan ? `<small>Desde</small> ${precioHTML(plan.precio)}` : `<b>${p.precio}</b>`;
    $("[data-hoja-base]").textContent = plan ? `${plan.base}. Sin IVA.` : p.precio === "Se cotiza" ? "Sin costo por cotizar." : "Un solo pago. Sin IVA.";
    cta.dataset.cotizar = plan ? plan.cotizar : COTIZAR[id];
    cta.textContent = plan ? "Quiero este plan" : "Me interesa";
    cuerpo.innerHTML = plan ? htmlPlan(plan) : id === "consultoria" ? htmlIA(p) : htmlPieza(p);
    cuerpo.scrollTop = 0;
    if (plan) { pinta(); recorrer(); }
    if (id === "consultoria") pintaTarea(0);
  };

  const abrir = (id, desde) => {
    origen = desde; poner(id);
    if (desde && desde.dataset.marca && !PLANES[id]) cta.dataset.cotizar = desde.dataset.marca;
    document.documentElement.classList.add("con-hoja");
    hoja.showModal();
    cuerpo.focus({ preventScroll: true });
    cuerpo.scrollTop = 0;
    if (!quieto && desde) {
      const a = (desde.closest(".plan") || desde).getBoundingClientRect(), b = hoja.getBoundingClientRect();
      hoja.animate([
        { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width},${a.height / b.height})`, opacity: .2 },
        { opacity: 1, offset: .45 }, { transform: "none", opacity: 1 }
      ], { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  };
  const cerrar = () => {
    parar(); if (!hoja.open) return;
    hoja.close();
    document.documentElement.classList.remove("con-hoja");
    if (origen) (origen.matches(".plan") ? origen.querySelector("[data-detalle]") : origen).focus({ preventScroll: true });
  };
  hoja.addEventListener("cancel", e => { e.preventDefault(); cerrar(); });
  hoja.addEventListener("click", e => { if (e.target === hoja) cerrar(); });
  $("[data-hoja-cerrar]").addEventListener("click", cerrar);
  cta.addEventListener("click", e => { e.preventDefault(); origen = null; cerrar(); document.querySelector("#cotizar").scrollIntoView({ behavior: quieto ? "auto" : "smooth" }); });
  pestanas.addEventListener("click", e => { const b = e.target.closest("[data-plan]"); if (b && b.dataset.plan !== actual) { origen = document.querySelector(`#planes [data-detalle="${b.dataset.plan}"]`); poner(b.dataset.plan); } });
  cuerpo.addEventListener("click", e => {
    const t = e.target.closest("[data-tarea]"); if (t) return pintaTarea(+t.dataset.tarea);
    const b = e.target.closest("[data-filtro],[data-semana],[data-dia]"); if (!b) return;
    parar();
    const f = b.dataset.filtro || null, s = +b.dataset.semana || 0, d = +b.dataset.dia || 0;
    const igual = (f && f === filtro) || (s && s === semana) || (d && d === dia);
    filtro = igual ? null : f; semana = igual ? 0 : s; dia = igual ? 0 : d;
    pinta();
    // En celular la lista queda debajo: regresa al calendario para ver el cambio
    if (f && !igual && innerWidth <= 860) $(".cal").scrollIntoView({ block: "center", behavior: quieto ? "auto" : "smooth" });
  });

  if (fino) {
    cuerpo.addEventListener("pointerover", e => {
      const b = e.target.closest("[data-filtro],[data-semana],[data-dia]");
      if (!b) { if (previa && !e.target.closest(".cal-rejilla,.partes,.semanas")) { previa = null; pinta(); } return; }
      if (reloj) { parar(); semana = 0; }
      previa = { filtro: b.dataset.filtro || null, semana: +b.dataset.semana || 0, dia: +b.dataset.dia || 0 };
      pinta();
    });
    cuerpo.addEventListener("pointerleave", () => { if (previa) { previa = null; pinta(); } });
  }

  document.querySelectorAll("[data-detalle]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); abrir(b.dataset.detalle, b); }));
  document.querySelectorAll(".plan").forEach(c => c.addEventListener("click", e => { if (!e.target.closest("a,button")) abrir(c.querySelector("[data-detalle]").dataset.detalle, c); }));
})();
