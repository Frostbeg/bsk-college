/* ============================================================
   БСК — редизайн · interactions
   ============================================================ */
(function () {
  "use strict";

  const doc = document;
  const body = doc.body;

  /* ---------- header state + reading progress ---------- */
  const header = doc.getElementById("header");
  const progress = doc.getElementById("progress");

  function onScroll() {
    const y = window.scrollY || doc.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progress) {
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? Math.min(100, (y / max) * 100) + "%" : "0%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const burger = doc.getElementById("burger");
  const menu = doc.getElementById("mobileMenu");

  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    body.classList.toggle("menu-open", open);
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
  }
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const revealEls = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- counters ---------- */
  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (!isFinite(target)) return;
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const counters = doc.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* ---------- specialties filter ---------- */
  const chips = doc.querySelectorAll(".chip[data-filter]");
  const programItems = doc.querySelectorAll("#programsList .program");

  if (chips.length && programItems.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const filter = chip.getAttribute("data-filter");
        chips.forEach(function (c) {
          const active = c === chip;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", String(active));
        });
        programItems.forEach(function (item) {
          const match = filter === "all" || item.getAttribute("data-cat") === filter;
          item.hidden = !match;
          if (match) {
            item.classList.add("is-visible");
            item.style.animation = "none";
            void item.offsetWidth;
            item.style.animation = "";
          }
        });
      });
    });
  }

  /* ---------- active nav link ---------- */
  const navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? doc.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { so.observe(s); });
  }

  /* ---------- accessibility mode ---------- */
  const a11yBtn = doc.getElementById("a11yBtn");
  const A11Y_KEY = "bsk-a11y";

  function setA11y(on) {
    doc.documentElement.classList.toggle("a11y", on);
    if (a11yBtn) a11yBtn.setAttribute("aria-pressed", String(on));
    try { localStorage.setItem(A11Y_KEY, on ? "1" : "0"); } catch (e) {}
  }

  if (a11yBtn) {
    let saved = "0";
    try { saved = localStorage.getItem(A11Y_KEY) || "0"; } catch (e) {}
    setA11y(saved === "1");
    a11yBtn.addEventListener("click", function () {
      setA11y(!doc.documentElement.classList.contains("a11y"));
    });
  }

  /* ---------- snackbar ---------- */
  const snackbar = doc.getElementById("snackbar");
  let snackTimer = null;

  window.showSnackbar = function (message) {
    if (!snackbar) return;
    snackbar.textContent = message;
    snackbar.classList.add("is-visible");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(function () {
      snackbar.classList.remove("is-visible");
    }, 4200);
  };

  /* ---------- contact form ---------- */
  const form = doc.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const message = form.querySelector("#message");
      const agree = form.querySelector('input[type="checkbox"]');

      if (name && !name.value.trim()) {
        window.showSnackbar("Укажите, как к вам обращаться");
        name.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        window.showSnackbar("Проверьте адрес электронной почты");
        email.focus();
        return;
      }
      if (message && !message.value.trim()) {
        window.showSnackbar("Напишите ваш вопрос");
        message.focus();
        return;
      }
      if (agree && !agree.checked) {
        window.showSnackbar("Нужно согласие на обработку персональных данных");
        agree.focus();
        return;
      }
      form.reset();
      window.showSnackbar("Спасибо! Это демонстрационная форма — сообщение не отправлено.");
    });
  }

  /* ---------- graceful img fallback ---------- */
  doc.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.style.opacity = "0";
    }, { once: true });
  });

  /* ---------- Apple Liquid Glass: блик под курсором ---------- */
  if (doc.documentElement.classList.contains("glass")) {
    var glassSelector = ".card, .pcard, .news-card, .service, .contact-form, " +
      ".page-hero__card, .hero__card, .btn, .chip, .badge, .a11y-btn, .mobile-menu";
    var activeGlass = null;

    function resetGlass() {
      if (!activeGlass) return;
      activeGlass.style.removeProperty("--lg-gx");
      activeGlass.style.removeProperty("--lg-gy");
      activeGlass = null;
    }

    doc.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var el = e.target && e.target.closest ? e.target.closest(glassSelector) : null;
      if (el !== activeGlass) {
        resetGlass();
        activeGlass = el;
      }
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      el.style.setProperty("--lg-gx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      el.style.setProperty("--lg-gy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }, { passive: true });

    doc.addEventListener("pointerleave", resetGlass);
    window.addEventListener("blur", resetGlass);
  }

  /* ---------- current year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
