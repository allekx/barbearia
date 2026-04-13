/**
 * Elite Corte — interações principais
 * Menu mobile, scroll reveal, carrossel de depoimentos, formulário demo
 */
(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const menuPrincipal = document.getElementById("menuPrincipal");
  const anoAtual = document.getElementById("anoAtual");
  const formContato = document.getElementById("formContato");
  const formFeedback = document.getElementById("formFeedback");

  /* Ano no rodapé */
  if (anoAtual) {
    anoAtual.textContent = String(new Date().getFullYear());
  }

  /* Menu hambúrguer */
  function setMenuOpen(open) {
    if (!header || !navToggle || !menuPrincipal) return;
    header.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (navToggle && menuPrincipal) {
    navToggle.addEventListener("click", function () {
      const open = !header.classList.contains("is-open");
      setMenuOpen(open);
    });

    menuPrincipal.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  /* Scroll reveal (Intersection Observer) */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Carrossel de depoimentos */
  const carousel = document.querySelector("[data-carousel]");
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  const btnPrev = document.querySelector(".carousel-prev");
  const btnNext = document.querySelector(".carousel-next");
  const viewport = document.querySelector(".carousel-viewport");

  if (carousel && track && dotsContainer) {
    const slides = track.querySelectorAll(".carousel-slide");
    let index = 0;
    let autoplayId = null;

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      dotsContainer.querySelectorAll(".carousel-dot").forEach(function (dot, di) {
        dot.setAttribute("aria-selected", di === index ? "true" : "false");
      });
    }

    slides.forEach(function (_, i) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Depoimento " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    goTo(0);

    if (btnPrev) btnPrev.addEventListener("click", function () { goTo(index - 1); resetAutoplay(); });
    if (btnNext) btnNext.addEventListener("click", function () { goTo(index + 1); resetAutoplay(); });

    function resetAutoplay() {
      if (autoplayId) clearInterval(autoplayId);
      autoplayId = setInterval(function () {
        goTo(index + 1);
      }, 6500);
    }
    resetAutoplay();

    if (viewport) {
      let startX = 0;
      viewport.addEventListener(
        "touchstart",
        function (e) {
          startX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      viewport.addEventListener(
        "touchend",
        function (e) {
          const endX = e.changedTouches[0].screenX;
          const diff = startX - endX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) goTo(index + 1);
            else goTo(index - 1);
            resetAutoplay();
          }
        },
        { passive: true }
      );
    }
  }

  /* Galeria: evita navegação em links placeholder */
  document.querySelectorAll(".galeria-item").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
      }
    });
  });

  /* Formulário: validação básica + feedback (demo, sem backend) */
  if (formContato && formFeedback) {
    formContato.addEventListener("submit", function (e) {
      e.preventDefault();
      formFeedback.textContent = "";
      formFeedback.classList.remove("success", "error");

      var nome = document.getElementById("nome");
      var email = document.getElementById("email");
      var mensagem = document.getElementById("mensagem");

      if (!nome.value.trim() || !email.value.trim() || !mensagem.value.trim()) {
        formFeedback.textContent = "Preencha todos os campos.";
        formFeedback.classList.add("error");
        return;
      }

      var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!okEmail) {
        formFeedback.textContent = "Digite um e-mail válido.";
        formFeedback.classList.add("error");
        return;
      }

      formFeedback.textContent = "Mensagem recebida! Em um site real, isso seria enviado ao servidor.";
      formFeedback.classList.add("success");
      formContato.reset();
    });
  }
})();
