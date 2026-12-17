/* =========================================================
   AR Creaciones — Página de pedido / cotización
   Lee content.json, permite seleccionar piezas y arma
   un mensaje de WhatsApp con la selección del cliente.
   ========================================================= */

(function () {
  "use strict";

  var gridEl = document.getElementById("catalogGrid");
  var statusEl = document.getElementById("catalogStatus");
  var noteEl = document.getElementById("catalogNote");
  var formEl = document.getElementById("orderForm");
  var messageEl = document.getElementById("orderMessage");
  var sendEl = document.getElementById("sendOrder");
  var clearEl = document.getElementById("clearSelection");
  var helpEl = document.getElementById("orderHelp");
  var countEl = document.getElementById("selectedCount");
  var countLabelEl = document.getElementById("selectedLabel");

  var PIEZAS = [];
  var CATALOGO = {};
  var NUMERO = "";
  var seleccion = {};

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function waLink(numero, mensaje) {
    var base = "https://wa.me/" + String(numero || "").replace(/\D/g, "");
    if (!mensaje) return base;
    return base + "?text=" + encodeURIComponent(mensaje);
  }

  function setStatus(mensaje, esError) {
    if (!statusEl) return;
    statusEl.textContent = mensaje || "";
    statusEl.classList.toggle("is-error", Boolean(esError));
  }

  function esPromocion(estado) {
    return String(estado || "").toLowerCase().indexOf("promo") !== -1;
  }

  /* ---------- Render del catálogo ---------- */
  function renderCatalogo() {
    if (!gridEl) return;

    if (!PIEZAS.length) {
      gridEl.innerHTML = '<p class="order-grid-empty">Aún no hay piezas publicadas. Escríbenos por WhatsApp y te contamos qué está disponible.</p>';
      return;
    }

    gridEl.innerHTML = PIEZAS.map(function (pieza, index) {
      var id = pieza.id || "pieza-" + (index + 1);
      var nombre = pieza.nombre || "Pieza";
      var estado = pieza.estado || "Stock";
      var precio = pieza.precio || "Consultar";
      var imagen = pieza.imagen || "";
      var alt = pieza.alt || nombre;
      var badgeClase = esPromocion(estado) ? "order-badge order-badge--promo" : "order-badge";

      return '' +
        '<label class="order-card" data-id="' + esc(id) + '">' +
          '<input type="checkbox" name="pieza" value="' + esc(id) + '" data-nombre="' + esc(nombre) + '" data-precio="' + esc(precio) + '" data-estado="' + esc(estado) + '" />' +
          '<span class="order-check" aria-hidden="true"></span>' +
          '<span class="order-media">' +
            '<img src="' + esc(imagen) + '" alt="' + esc(alt) + '" width="400" height="400" loading="lazy" />' +
          '</span>' +
          '<span class="order-info">' +
            '<span class="' + badgeClase + '">' + esc(estado) + '</span>' +
            '<span class="order-name">' + esc(nombre) + '</span>' +
            '<span class="order-price">Precio: <strong>' + esc(precio) + '</strong></span>' +
          '</span>' +
        '</label>';
    }).join("");
  }

  /* ---------- Textos desde content.json ---------- */
  function renderTextos(data) {
    var catalogo = data.catalogo || {};
    CATALOGO = catalogo;

    var eyebrow = document.getElementById("catalogEyebrow");
    var titulo = document.getElementById("catalogTitle");
    var lead = document.getElementById("catalogLead");
    var checkoutTitle = document.getElementById("checkoutTitle");

    if (eyebrow && catalogo.eyebrow) eyebrow.textContent = catalogo.eyebrow;
    if (titulo && catalogo.titulo) titulo.textContent = catalogo.titulo;
    if (lead && catalogo.parrafo) lead.textContent = catalogo.parrafo;
    if (noteEl && catalogo.nota) noteEl.textContent = catalogo.nota;
    if (sendEl && catalogo.botonEnviar) sendEl.textContent = catalogo.botonEnviar;
    if (checkoutTitle && catalogo.tituloCheckout) checkoutTitle.textContent = catalogo.tituloCheckout;
    if (messageEl && catalogo.placeholderMensaje) messageEl.setAttribute("placeholder", catalogo.placeholderMensaje);

    if (document.title && catalogo.titulo) {
      document.title = catalogo.titulo + " · AR Creaciones";
    }
  }

  /* ---------- Estado de la selección ---------- */
  function seleccionadas() {
    return PIEZAS.filter(function (pieza, index) {
      return Boolean(seleccion[pieza.id || "pieza-" + (index + 1)]);
    });
  }

  function actualizarEstado() {
    var total = Object.keys(seleccion).length;

    if (countEl) countEl.textContent = String(total);
    if (countLabelEl) {
      countLabelEl.textContent = total === 1 ? "pieza seleccionada" : "piezas seleccionadas";
    }
    if (sendEl) sendEl.disabled = total === 0;
    if (clearEl) clearEl.hidden = total === 0;

    if (helpEl) {
      if (total === 0) {
        helpEl.textContent = "Selecciona al menos una pieza para enviar tu cotización.";
        helpEl.classList.remove("is-ready");
      } else {
        helpEl.textContent = "Listo: al enviar se abrirá WhatsApp con tu selección y tu mensaje.";
        helpEl.classList.add("is-ready");
      }
    }

    if (statusEl) {
      setStatus(total === 0
        ? (CATALOGO.estadoCatalogo || "Promociones y Stock relevantes")
        : total + " de " + PIEZAS.length + " piezas seleccionadas");
    }
  }

  function limpiarSeleccion() {
    seleccion = {};
    if (gridEl) {
      gridEl.querySelectorAll(".order-card").forEach(function (card) {
        card.classList.remove("is-selected");
      });
      gridEl.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
        input.checked = false;
      });
    }
    actualizarEstado();
  }

  /* ---------- Mensaje de WhatsApp ---------- */
  function construirMensaje() {
    var piezas = seleccionadas();
    if (!piezas.length) return "";

    var lineas = [];
    lineas.push(CATALOGO.mensajeIntro || "Hola AR Creaciones, quiero cotizar estas piezas:");
    lineas.push("");

    piezas.forEach(function (pieza, i) {
      var nombre = pieza.nombre || "Pieza";
      var precio = pieza.precio || "Consultar";
      var estado = pieza.estado || "Stock";
      lineas.push((i + 1) + ". " + nombre + " — " + precio + " — " + estado);
    });

    var texto = messageEl ? messageEl.value.trim() : "";
    if (texto) {
      lineas.push("");
      lineas.push("Mi mensaje:");
      lineas.push(texto);
    }

    lineas.push("");
    lineas.push(CATALOGO.mensajeCierre || "Gracias.");
    return lineas.join("\n");
  }

  /* ---------- Eventos ---------- */
  function bindEventos() {
    if (gridEl) {
      gridEl.addEventListener("change", function (event) {
        var input = event.target;
        if (!input || input.type !== "checkbox") return;

        var card = input.closest(".order-card");
        var id = input.value;

        if (input.checked) {
          seleccion[id] = true;
        } else {
          delete seleccion[id];
        }

        if (card) card.classList.toggle("is-selected", input.checked);
        actualizarEstado();
      });
    }

    if (clearEl) {
      clearEl.addEventListener("click", limpiarSeleccion);
    }

    if (formEl) {
      formEl.addEventListener("submit", function (event) {
        event.preventDefault();

        var mensaje = construirMensaje();
        if (!mensaje) {
          actualizarEstado();
          return;
        }

        var url = waLink(NUMERO, mensaje);
        var ventana = window.open(url, "_blank", "noopener");
        if (!ventana) window.location.href = url;
      });
    }
  }

  /* ---------- Header, menú y año ---------- */
  function bindChrome() {
    var header = document.getElementById("header");
    var nav = document.getElementById("nav");
    var navToggle = document.getElementById("navToggle");
    var year = document.getElementById("year");

    if (year) year.textContent = new Date().getFullYear();

    function onScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    function closeNav() {
      if (!nav || !navToggle) return;
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    }

    if (header) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (nav && navToggle) {
      navToggle.addEventListener("click", function () {
        var abierto = nav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(abierto));
        navToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeNav);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeNav();
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 820) closeNav();
      });
    }
  }

  /* ---------- Carga de datos ---------- */
  function init() {
    bindChrome();
    bindEventos();
    actualizarEstado();

    Promise.all([
      fetch("content.json", { cache: "no-cache" }).then(function (res) {
        if (!res.ok) throw new Error("No se pudo cargar content.json");
        return res.json();
      }),
      fetch("stock.json", { cache: "no-cache" }).then(function (res) {
        if (!res.ok) throw new Error("No se pudo cargar stock.json");
        return res.json();
      })
    ])
      .then(function (resultados) {
        var data = resultados[0];
        var stock = resultados[1];

        NUMERO = (data.whatsapp && data.whatsapp.numero) || "";

        // Las piezas (foto, nombre...) vienen de content.json; el precio y el
        // estado se cruzan desde stock.json por id.
        var galeria = (data.galeria && Array.isArray(data.galeria.piezas)) ? data.galeria.piezas : [];
        var stockPorId = {};
        ((stock && stock.piezas) || []).forEach(function (item) {
          if (item && item.id) stockPorId[item.id] = item;
        });

        PIEZAS = galeria.map(function (pieza) {
          var extra = stockPorId[pieza.id] || {};
          var copia = {};
          Object.keys(pieza).forEach(function (clave) { copia[clave] = pieza[clave]; });
          copia.precio = extra.precio || pieza.precio || "Consultar";
          copia.estado = extra.estado || pieza.estado || "Stock";
          return copia;
        });

        renderTextos(data);
        renderCatalogo();
        actualizarEstado();
      })
      .catch(function (error) {
        setStatus("No pudimos cargar el catálogo. Recarga la página o escríbenos por WhatsApp.", true);
        if (gridEl) {
          gridEl.innerHTML = '<p class="order-grid-empty">El catálogo no está disponible en este momento. <a href="https://wa.me/584142676856" target="_blank" rel="noopener">Escríbenos por WhatsApp</a> y te enviamos las piezas disponibles.</p>';
        }
        console.error(error);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
