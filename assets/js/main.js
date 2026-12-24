/* Comportamiento general de la página: menú, scroll, tarjetas, formulario y preguntas. */
(() => {
  const $ = (id) => document.getElementById(id);
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

  $("anio").textContent = new Date().getFullYear();

  // ----- Menú en celular -----
  const nav = $("nav");
  const menu = $("menu");

  function abrirMenu(abierto) {
    nav.classList.toggle("abierto", abierto);
    menu.setAttribute("aria-expanded", abierto);
  }
  menu.addEventListener("click", () => abrirMenu(!nav.classList.contains("abierto")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) abrirMenu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("abierto")) {
      abrirMenu(false);
      menu.focus();
    }
  });

  // ----- Sección actual resaltada en el menú -----
  if (window.IntersectionObserver) {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          nav.querySelector(`a:not(.boton)[href="#${target.id}"]`)?.classList.toggle("activo", isIntersecting);
        }
      },
      { rootMargin: "-45% 0px -50%" },
    );
    document.querySelectorAll("section[id], #soluciones").forEach((s) => observador.observe(s));
  }

  // ----- Scroll: barra de avance, botón "subir" y desvanecido de la portada -----
  // Las medidas se toman una vez y se renuevan solo si cambia el tamaño; el scroll
  // escribe únicamente transform y opacity, que no obligan a recalcular la página.
  const ALTO_CABECERA = 76;
  const avance = $("avance");
  const subir = $("subir");
  const portada = $("inicio");
  const contenidoPortada = portada.querySelector(".w");
  let recorrido = 0;
  let inicioDesvanecido = 0;
  let pendiente = false;

  function alScrollear() {
    pendiente = false;
    const y = scrollY;
    avance.style.transform = `scaleX(${recorrido > 0 ? Math.min(y / recorrido, 1) : 0})`;
    subir.classList.toggle("ver", y > 600);
    if (menosMovimiento.matches) return;
    const p = Math.min(Math.max(0, y - inicioDesvanecido) / (innerHeight * 0.8), 1);
    contenidoPortada.style.opacity = 1 - p * 0.75;
    contenidoPortada.style.transform = p ? `translateY(${p * -50}px) scale(${1 + p * 0.05})` : "";
  }
  function medir() {
    const alto = portada.offsetHeight;
    recorrido = document.documentElement.scrollHeight - innerHeight;
    inicioDesvanecido = Math.max(0, alto + ALTO_CABECERA - innerHeight);
    portada.style.top = `${Math.min(ALTO_CABECERA, innerHeight - alto)}px`;
    alScrollear();
  }
  addEventListener(
    "scroll",
    () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(alScrollear);
    },
    { passive: true },
  );
  addEventListener("resize", medir);
  // El alto total cambia al abrir una pregunta o agrandar el cuadro de texto.
  if (window.ResizeObserver) new ResizeObserver(medir).observe(document.body);
  medir();

  // ----- Tarjetas de soluciones: el detalle se abre en una ventana -----
  const modal = $("modal");
  const cuerpo = $("cuerpo");
  const quitarSeleccion = () => document.querySelectorAll(".card.sel").forEach((c) => c.classList.remove("sel"));

  document.querySelectorAll(".card").forEach((card) => {
    card.querySelector("summary").addEventListener("click", (e) => {
      if (!modal.showModal) return; // navegador sin <dialog>: la tarjeta se despliega
      e.preventDefault();
      $("titulo").textContent = card.querySelector("h3").textContent;
      $("icono").replaceChildren(card.querySelector(".ico svg").cloneNode(true));
      $("descripcion").textContent = card.querySelector(".lead").textContent;
      cuerpo.replaceChildren(card.querySelector(".tarjetas").cloneNode(true));
      quitarSeleccion();
      card.classList.add("sel");
      modal.classList.remove("sale");
      modal.showModal();
      cuerpo.scrollTop = 0;
    });
  });

  function cerrarModal() {
    if (!modal.open || modal.classList.contains("sale")) return;
    modal.classList.add("sale");
    setTimeout(() => {
      modal.close();
      modal.classList.remove("sale");
      quitarSeleccion();
    }, 200);
  }
  modal.querySelector(".cerrar").addEventListener("click", cerrarModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal(); // clic afuera
  });
  modal.addEventListener("cancel", (e) => {
    e.preventDefault(); // tecla Escape
    cerrarModal();
  });

  // ----- "Consultar por esto": lleva al formulario con la solución ya elegida -----
  document.addEventListener("click", (e) => {
    const boton = e.target.closest(".cta");
    if (!boton) return;
    e.preventDefault();
    $("interes").value = boton.dataset.interes;
    if (modal.open) modal.close();
    quitarSeleccion();
    setTimeout(() => {
      $("contacto").scrollIntoView();
      $("form").elements.nombre.focus({ preventScroll: true });
    }, 0);
  });

  // ----- Preguntas frecuentes: apertura y cierre suaves -----
  document.querySelectorAll("#preguntas details").forEach((d) => {
    const pregunta = d.querySelector("summary");
    let animacion;
    pregunta.addEventListener("click", (e) => {
      if (!d.animate || menosMovimiento.matches) return;
      e.preventDefault();
      const abre = !d.open || d.classList.contains("cerrando");
      const desde = d.offsetHeight;
      animacion?.cancel();
      d.open = true;
      d.classList.toggle("cerrando", !abre);
      const hasta = abre ? d.offsetHeight : pregunta.offsetHeight;
      d.style.overflow = "hidden";
      animacion = d.animate({ height: [`${desde}px`, `${hasta}px`] }, { duration: 320, easing: "ease" });
      animacion.onfinish = () => {
        d.open = abre;
        d.classList.remove("cerrando");
        d.style.overflow = "";
      };
    });
  });
})();
