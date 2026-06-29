// =============================================
//  ENCANTO ACCESORIOS — script.js
// =============================================

document.addEventListener("DOMContentLoaded", function () {

  // ----------------------------------------
  // 1. VALIDACIÓN DEL FORMULARIO
  // ----------------------------------------
  const formulario = document.getElementById("formulario");
  const alertaExito = document.getElementById("alerta-exito");
  const alertaError = document.getElementById("alerta-error");
  const btnEnviar = document.getElementById("btn-enviar");
  const btnTexto = document.getElementById("btn-texto");
  const btnSpinner = document.getElementById("btn-spinner");

  if (formulario) {
    formulario.addEventListener("submit", function (e) {
      alertaExito.classList.add("d-none");
      alertaError.classList.add("d-none");

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!nombre || !email || !telefono || !mensaje || !emailValido) {
        e.preventDefault();
        formulario.classList.add("was-validated");
        alertaError.classList.remove("d-none");
        alertaError.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      btnTexto.textContent = "Enviando...";
      btnSpinner.classList.remove("d-none");
      btnEnviar.disabled = true;
    });
  }

  // ----------------------------------------
  // 2. CONTADOR DE CARACTERES EN EL TEXTAREA
  // ----------------------------------------
  const textarea = document.getElementById("mensaje");
  const charCount = document.getElementById("char-count");
  const MAX_CHARS = 300;

  if (textarea && charCount) {
    textarea.addEventListener("input", function () {
      const len = this.value.length;
      if (len > MAX_CHARS) this.value = this.value.substring(0, MAX_CHARS);
      charCount.textContent = Math.min(len, MAX_CHARS);

      if (len >= MAX_CHARS * 0.9) {
        charCount.classList.add("text-danger", "fw-bold");
      } else {
        charCount.classList.remove("text-danger", "fw-bold");
      }
    });
  }

  // ----------------------------------------
  // 3. BOTÓN VOLVER ARRIBA (circular violeta)
  // ----------------------------------------
  const btnTop = document.getElementById("btn-top");

  if (btnTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        btnTop.style.display = "flex";
      } else {
        btnTop.style.display = "none";
      }
    });

    btnTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ----------------------------------------
  // 4. ANIMACIÓN DE CONTADORES
  // ----------------------------------------
  function animarContador(elemento, objetivo, sufijo = "+") {
    if (!elemento) return;
    let actual = 0;
    const pasos = 60;
    const incremento = objetivo / pasos;
    const intervalo = 1500 / pasos;

    const timer = setInterval(function () {
      actual += incremento;
      if (actual >= objetivo) {
        actual = objetivo;
        clearInterval(timer);
      }
      elemento.textContent = Math.floor(actual) + sufijo;
    }, intervalo);
  }

  const sectionNosotros = document.getElementById("nosotros");
  const contadorClientes = document.getElementById("contador-clientes");
  const contadorProductos = document.getElementById("contador-productos");

  if (sectionNosotros) {
    let activados = false;
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !activados) {
        activados = true;
        animarContador(contadorClientes, 200);
        animarContador(contadorProductos, 50);
      }
    }, { threshold: 0.3 }).observe(sectionNosotros);
  }

  // ----------------------------------------
  // 5. ANIMACIÓN DE CARDS AL HACER SCROLL
  // ----------------------------------------
  const elementosAnimados = document.querySelectorAll(".product-card, .stat-card");

  elementosAnimados.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  const obsCards = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obsCards.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elementosAnimados.forEach(function (el) { obsCards.observe(el); });

  // ----------------------------------------
  // 6. ENLACE ACTIVO EN NAVBAR AL HACER SCROLL
  // ----------------------------------------
  const secciones = document.querySelectorAll("section[id]");
  const enlacesNav = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", function () {
    let seccionActual = "";
    secciones.forEach(function (seccion) {
      if (window.scrollY >= seccion.offsetTop - 80) {
        seccionActual = seccion.getAttribute("id");
      }
    });
    enlacesNav.forEach(function (enlace) {
      enlace.classList.toggle("active", enlace.getAttribute("href") === "#" + seccionActual);
    });
  });

  // ----------------------------------------
  // 7. CIERRE DEL MENÚ MÓVIL AL HACER CLIC
  // ----------------------------------------
  const navCollapse = document.getElementById("menu");

  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navCollapse)?.hide();
      }
    });
  });

});