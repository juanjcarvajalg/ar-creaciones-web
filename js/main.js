/* =========================================================
   AR Creaciones — interacciones
   ========================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const navToggle = document.getElementById("navToggle");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxMeta = document.getElementById("lightboxMeta");
    const lightboxClose = document.getElementById("lightboxClose");
    const year = document.getElementById("year");

    /* ---------- Año actual ---------- */
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- Header al hacer scroll ---------- */
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- Menú móvil ---------- */
    function closeNav() {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    }

    if (navToggle && nav) {
      navToggle.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeNav);
      });
    }

    /* ---------- Animaciones de aparición ---------- */
    const revealEls = document.querySelectorAll(".reveal");

    revealEls.forEach(function (el) {
      const delay = el.getAttribute("data-delay");
      if (delay) el.style.setProperty("--delay", delay + "ms");
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealEls.forEach(function (el) { observer.observe(el); });

      // Fallback: revela lo que ya está en el viewport al cargar
      function revealInViewport() {
        var vh = window.innerHeight;
        revealEls.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top < vh && rect.bottom > 0) {
            el.classList.add("is-visible");
          }
        });
      }
      window.addEventListener("load", revealInViewport);
      setTimeout(revealInViewport, 600);
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---------- Lightbox ---------- */
    let lastFocused = null;

    function openLightbox(src, title, meta) {
      lastFocused = document.activeElement;
      lightboxImg.src = src;
      lightboxImg.alt = title + (meta ? " — " + meta : "");
      lightboxTitle.textContent = title;
      lightboxMeta.textContent = meta || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImg.src = "";
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }

    // Delegación: la galería se regenera dinámicamente desde content.json
    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-lightbox]");
      if (!trigger) return;
      openLightbox(
        trigger.getAttribute("data-lightbox"),
        trigger.getAttribute("data-title") || "",
        trigger.getAttribute("data-meta") || ""
      );
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
    }

    /* ---------- Teclado ---------- */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (!lightbox.hidden) closeLightbox();
        if (nav.classList.contains("is-open")) closeNav();
      }
    });

    /* ---------- Cerrar menú al pasar a escritorio ---------- */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeNav();
    });
  });
})();
