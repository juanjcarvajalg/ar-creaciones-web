/* =========================================================
   AR Creaciones — renderiza la landing desde content.json
   ========================================================= */

(function () {
  "use strict";

  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function setText(selector, value) {
    if (value === undefined || value === null) return;
    qsa(selector).forEach(function (el) {
      el.textContent = value;
    });
  }

  function setHTML(selector, value) {
    if (value === undefined || value === null) return;
    qsa(selector).forEach(function (el) {
      el.innerHTML = value;
    });
  }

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

  function renderHero(data) {
    var hero = data.hero || {};
    setText('[data-content="hero.eyebrow"]', hero.eyebrow);
    setText('[data-content="hero.parrafo"]', hero.parrafo);
    setText('[data-content="hero.botonPrincipal"]', hero.botonPrincipal);
    setText('[data-content="hero.botonSecundario"]', hero.botonSecundario);
    setText('[data-content="hero.figcaption"]', hero.figcaption);

    var h1 = qs('[data-content="hero.titulo"]');
    if (h1 && hero.titulo) {
      var titulo = esc(hero.titulo);
      if (hero.tituloEnfasis) {
        titulo = titulo.replace(esc(hero.tituloEnfasis), "<em>" + esc(hero.tituloEnfasis) + "</em>");
      }
      h1.innerHTML = titulo;
    }

    var img = qs('[data-hero-img]');
    if (img) {
      if (hero.imagen) img.setAttribute("src", hero.imagen);
      if (hero.alt) img.setAttribute("alt", hero.alt);
    }

    var notas = qs('[data-hero-notes]');
    if (notas && Array.isArray(hero.notas)) {
      notas.innerHTML = hero.notas.map(function (nota) {
        return "<li>" + esc(nota) + "</li>";
      }).join("");
    }
  }

  function renderCarrusel(data) {
    var track = qs('[data-marquee]');
    if (!track) return;
    var mensajes = (data.carrusel && data.carrusel.mensajes) || [];
    if (!mensajes.length) return;

    var items = [];
    // Se duplica para que el bucle del marquee sea continuo
    mensajes.concat(mensajes).forEach(function (mensaje) {
      items.push('<span>' + esc(mensaje) + '</span><span class="dot"></span>');
    });
    track.innerHTML = items.join("");
  }

  function renderGaleria(data, numero) {
    var galeria = data.galeria || {};
    setText('[data-content="galeria.eyebrow"]', galeria.eyebrow);
    setText('[data-content="galeria.titulo"]', galeria.titulo);
    setText('[data-content="galeria.parrafo"]', galeria.parrafo);

    var cont = qs('[data-gallery]');
    if (!cont || !Array.isArray(galeria.piezas)) return;

    cont.innerHTML = galeria.piezas.map(function (pieza) {
      var imagen = pieza.imagen || "";
      var alt = pieza.alt || pieza.nombre || "";
      var mensaje = pieza.mensajeWhatsApp || ("Hola AR Creaciones, me interesa " + (pieza.nombre || "una pieza") + ".");
      var descripcion = pieza.descripcion || pieza.materiales || "";
      return '' +
        '<article class="card is-visible">' +
          '<button class="card-media" type="button" data-lightbox="' + esc(imagen) + '" data-title="' + esc(pieza.nombre || "") + '" data-meta="' + esc(pieza.materiales || "") + '">' +
            '<img src="' + esc(imagen) + '" alt="' + esc(alt) + '" width="800" height="1000" loading="lazy" />' +
            '<span class="card-overlay"><span>Ver detalle</span></span>' +
          '</button>' +
          '<div class="card-info">' +
            '<h3>' + esc(pieza.nombre || "") + '</h3>' +
            '<p>' + esc(descripcion) + '</p>' +
            '<a class="card-link" href="' + esc(waLink(numero, mensaje)) + '" target="_blank" rel="noopener">Consultar <span aria-hidden="true">↗</span></a>' +
          '</div>' +
        '</article>';
    }).join("");
  }

  function renderMarca(data) {
    var marca = data.marca || {};
    setText('[data-content="marca.eyebrow"]', marca.eyebrow);
    setText('[data-content="marca.figcaption"]', marca.figcaption);
    setText('[data-content="marca.pensamiento"]', marca.pensamiento);

    var h2 = qs('[data-content="marca.titulo"]');
    if (h2 && marca.titulo) {
      h2.innerHTML = esc(marca.titulo) + '<br /><em>' + esc(marca.tituloEnfasis || "") + '</em>';
    }

    var parrafos = qs('[data-marca-parrafos]');
    if (parrafos && Array.isArray(marca.parrafos)) {
      parrafos.innerHTML = marca.parrafos.map(function (p) {
        return "<p>" + esc(p) + "</p>";
      }).join("");
    }

    var img = qs('[data-marca-img]');
    if (img) {
      if (marca.imagen) img.setAttribute("src", marca.imagen);
      if (marca.alt) img.setAttribute("alt", marca.alt);
    }

    var valores = qs('[data-marca-valores]');
    if (valores && Array.isArray(marca.valores)) {
      valores.innerHTML = marca.valores.map(function (valor) {
        return '' +
          '<li>' +
            '<span class="value-num">' + esc(valor.numero || "") + '</span>' +
            '<div>' +
              '<h3>' + esc(valor.titulo || "") + '</h3>' +
              '<p>' + esc(valor.texto || "") + '</p>' +
            '</div>' +
          '</li>';
      }).join("");
    }
  }

  function renderContacto(data, numero) {
    var contacto = data.contacto || {};
    setText('[data-content="contacto.eyebrow"]', contacto.eyebrow);
    setText('[data-content="contacto.parrafo"]', contacto.parrafo);
    setText('[data-content="contacto.botonPrincipal"]', contacto.botonPrincipal);
    setText('[data-content="contacto.botonSecundario"]', contacto.botonSecundario);
    setText('[data-content="contacto.botonPromocion"]', contacto.botonPromocion);
    setText('[data-content="contacto.lineaFinal"]', contacto.lineaFinal);

    var h2 = qs('[data-content="contacto.titulo"]');
    if (h2 && contacto.titulo) {
      h2.innerHTML = esc(contacto.titulo) + '<br /><em>' + esc(contacto.tituloEnfasis || "") + '</em>';
    }

    var mensaje = (data.whatsapp && data.whatsapp.mensajeGeneral) || "";
    var botonWa = qs('[data-contacto-wa]');
    if (botonWa) botonWa.setAttribute("href", waLink(numero, mensaje));
  }

  function renderFooter(data) {
    var footer = data.footer || {};
    setText('[data-content="footer.descripcion"]', footer.descripcion);
    setText('[data-content="footer.firma"]', footer.firma);
  }

  function renderWhatsappLinks(data) {
    var numero = (data.whatsapp && data.whatsapp.numero) || "";
    var mensaje = (data.whatsapp && data.whatsapp.mensajeGeneral) || "";
    qsa("[data-wa-general]").forEach(function (el) {
      el.setAttribute("href", waLink(numero, mensaje));
    });
    var footerWa = qs("[data-wa-footer]");
    if (footerWa) footerWa.setAttribute("href", waLink(numero, ""));
  }

  function render(data) {
    var numero = (data.whatsapp && data.whatsapp.numero) || "";

    setText('[data-content="header.tagline"]', data.header && data.header.tagline);
    renderHero(data);
    renderCarrusel(data);
    renderGaleria(data, numero);
    renderMarca(data);
    renderContacto(data, numero);
    renderFooter(data);
    renderWhatsappLinks(data);
  }

  document.addEventListener("DOMContentLoaded", function () {
    fetch("content.json", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("No se pudo cargar content.json");
        return res.json();
      })
      .then(function (data) {
        render(data);
        document.dispatchEvent(new CustomEvent("content:rendered"));
      })
      .catch(function (err) {
        // Si falla, la página conserva el contenido por defecto del HTML
        console.warn("Render desde JSON no disponible:", err);
      });
  });
})();
