(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ── Year ──────────────────────────────────────────────────────────────────
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ── Navbar scroll state ───────────────────────────────────────────────────
  const navbar = $("#navbar");
  const scrollTopBtn = $("#scroll-top");

  function onScrollUpdate() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 36);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", y > 420);
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ── Mobile menu ───────────────────────────────────────────────────────────
  const mobileToggle = $("#mobile-toggle");
  const mobileDrawer = $("#mobile-drawer");
  const iconMenu = $("#icon-menu");
  const iconClose = $("#icon-close");

  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.toggle("open", open);
    mobileToggle.setAttribute("aria-expanded", String(open));
    if (iconMenu) iconMenu.style.display = open ? "none" : "block";
    if (iconClose) iconClose.style.display = open ? "block" : "none";
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () =>
      setMobileMenu(!mobileDrawer.classList.contains("open"))
    );
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  // ── Scroll spy: active nav link ───────────────────────────────────────────
  const sections = $$("section[id]");
  const navLinks = $$(".nav-links a, .mobile-drawer nav a");

  function onScrollSpy() {
    const scrollPos = window.scrollY + 130;
    let current = null;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) current = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", Boolean(href && href === `#${current}`));
    });
  }

  window.addEventListener("scroll", onScrollSpy, { passive: true });

  // ── IntersectionObserver reveal animations ────────────────────────────────
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ── Portfolio filters ─────────────────────────────────────────────────────
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "Tous" && cat !== filter);
      });
    });
  });

  // ── Pre-select sector when clicking service/portfolio CTAs ────────────────
  const sectorSelect = $("#f-sector");
  $$("[data-select-sector]").forEach((el) => {
    el.addEventListener("click", () => {
      const sector = el.getAttribute("data-select-sector");
      if (sectorSelect && sector) sectorSelect.value = sector;
    });
  });

  // ── Interactive Territory City Selector ───────────────────────────────────
  const cityButtons = $$("[data-city]");
  const citySelect = $("#f-city");
  const territoryCta = $("#territory-cta");

  cityButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const city = btn.getAttribute("data-city");
      if (!city) return;
      cityButtons.forEach((b) => b.classList.toggle("city-pill--hq", b === btn));
      if (citySelect) citySelect.value = city;
      if (territoryCta) territoryCta.textContent = `Vérifier nos disponibilités à ${city} →`;
    });
  });

  // ── Project modal with Next / Prev navigation ─────────────────────────────
  const projectsData = [
    {
      title: "Résidence contemporaine des Cantons",
      category: "Résidentiel",
      scope: "Construction neuve clé en main",
      location: "Magog, QC (2025)",
      image: "./images/hero-magog.jpg",
      summary:
        "Résidence unifamiliale alliant parement de cèdre naturel, toiture d’acier à joints debout et fenestration panoramique adaptée au climat estrien.",
      highlights: [
        "Enveloppe haute efficacité énergétique",
        "Parement cèdre & acier architectural",
        "Fondation en pierre naturelle et dalle chauffante",
      ],
    },
    {
      title: "Aire ouverte & menuiserie sur mesure",
      category: "Résidentiel",
      scope: "Rénovation intérieure majeure",
      location: "Sherbrooke, QC (2025)",
      image: "./images/project-residential.jpg",
      summary:
        "Reconfiguration structurale complète avec poutres de bois apparentes, îlot en quartz et intégration d’une large porte-patio vers le boisé.",
      highlights: [
        "Modification structurale et poutre porteuse",
        "Ébénisterie sur mesure en chêne blanc",
        "Éclairage architectural encastré",
      ],
    },
    {
      title: "Immeuble 6 logements — Architecture urbaine",
      category: "Multilogement",
      scope: "Construction multilogement",
      location: "Granby, QC (2024)",
      image: "./images/project-multilogement.jpg",
      summary:
        "Immeuble locatif de six unités pensé pour la pérennité : maçonnerie de brique, acier anthracite, balcons avec garde-corps vitrés et insonorisation renforcée.",
      highlights: [
        "Insonorisation supérieure entre étages",
        "Revêtements extérieurs sans entretien",
        "Livraison dans l’échéancier convenu",
      ],
    },
    {
      title: "Aménagement de bureaux & espace client",
      category: "Commercial",
      scope: "Aménagement commercial clé en main",
      location: "Magog, QC (2024)",
      image: "./images/project-commercial.jpg",
      summary:
        "Transformation complète d’un local commercial intégrant plafond à lattes acoustiques, cloisons vitrées et plancher de béton poli.",
      highlights: [
        "Plafond acoustique en bois & acier noir",
        "Salles de rencontre vitrées",
        "Conformité complète aux normes commerciales",
      ],
    },
  ];

  const modal = $("#project-modal");
  const modalImg = $("#modal-img");
  const modalScope = $("#modal-scope");
  const modalLoc = $("#modal-loc");
  const modalTitle = $("#modal-title");
  const modalSummary = $("#modal-summary");
  const modalHighlights = $("#modal-highlights");
  const modalClose = $("#modal-close");
  const modalX = $("#modal-x");
  const modalPrev = $("#modal-prev");
  const modalNext = $("#modal-next");
  const modalCta = $("#modal-cta");
  let currentModalIdx = 0;

  function openModal(idx) {
    const normalized = (idx + projectsData.length) % projectsData.length;
    currentModalIdx = normalized;
    const p = projectsData[normalized];
    if (!p || !modal) return;
    modalImg.src = p.image;
    modalImg.alt = p.title;
    modalScope.textContent = `${p.category} · ${p.scope}`;
    modalLoc.textContent = p.location;
    modalTitle.textContent = p.title;
    modalSummary.textContent = p.summary;
    modalHighlights.innerHTML = "";
    p.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = '<span class="text-brass">✓</span> <span></span>';
      li.querySelectorAll("span")[1].textContent = item;
      modalHighlights.appendChild(li);
    });
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  $$("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(Number(btn.getAttribute("data-open-modal"))));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalX) modalX.addEventListener("click", closeModal);
  if (modalPrev) modalPrev.addEventListener("click", () => openModal(currentModalIdx - 1));
  if (modalNext) modalNext.addEventListener("click", () => openModal(currentModalIdx + 1));
  if (modalCta) {
    modalCta.addEventListener("click", () => {
      const p = projectsData[currentModalIdx];
      if (sectorSelect && p) sectorSelect.value = p.category;
      closeModal();
    });
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openModal(currentModalIdx - 1);
    if (e.key === "ArrowRight") openModal(currentModalIdx + 1);
  });

  // ── FAQ accordion ─────────────────────────────────────────────────────────
  $$(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // ── Quote form ────────────────────────────────────────────────────────────
  const quoteForm = $("#quote-form");
  const formSuccess = $("#form-success");
  const formSuccessText = $("#form-success-text");
  const mailtoLink = $("#mailto-link");
  const resetForm = $("#reset-form");

  function showFieldError(inputId, message) {
    const input = $(`#${inputId}`);
    if (!input) return;
    const existing = input.parentNode.querySelector(".error-msg");
    if (existing) existing.remove();
    input.classList.add("field-error");
    const err = document.createElement("p");
    err.className = "error-msg";
    err.textContent = message;
    input.parentNode.appendChild(err);
  }

  function clearFieldError(inputId) {
    const input = $(`#${inputId}`);
    if (!input) return;
    input.classList.remove("field-error");
    const err = input.parentNode.querySelector(".error-msg");
    if (err) err.remove();
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      $$(".field-input", quoteForm).forEach((inp) => clearFieldError(inp.id));

      const name = $("#f-name").value.trim();
      const phone = $("#f-phone").value.trim();
      const email = $("#f-email").value.trim();
      const city = $("#f-city").value;
      const sector = $("#f-sector").value;
      const type = $("#f-type").value;
      const budget = $("#f-budget").value;
      const message = $("#f-message").value.trim();

      let valid = true;
      if (!name) { showFieldError("f-name", "Le nom complet est requis."); valid = false; }
      if (!phone) { showFieldError("f-phone", "Le numéro de téléphone est requis."); valid = false; }
      if (!email) {
        showFieldError("f-email", "Le courriel est requis.");
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError("f-email", "Veuillez entrer une adresse courriel valide.");
        valid = false;
      }
      if (!message) { showFieldError("f-message", "Une brève description du projet est requise."); valid = false; }
      if (!valid) return;

      const subject = encodeURIComponent(
        `Demande de soumission (${sector} — ${city}) | ${name || "Client"}`
      );
      const body = encodeURIComponent(
        `Nom : ${name}\nTéléphone : ${phone}\nCourriel : ${email}\nVille : ${city}\nSecteur : ${sector}\nType de projet : ${type}\nBudget estimé : ${budget}\n\nDescription :\n${message}`
      );

      if (mailtoLink) mailtoLink.href = `mailto:info@lesbatisseurshm.com?subject=${subject}&body=${body}`;

      if (formSuccessText) {
        formSuccessText.innerHTML =
          'Merci <strong></strong> ! Votre demande pour un projet <span class="text-brass-light"></span> à <strong></strong> est prête. Cliquez ci-dessous pour l’expédier directement via votre messagerie ou appelez-nous au <a href="tel:+18199931934" class="text-brass-light tabular-nums" style="text-decoration:underline">(819) 993-1934</a>.';
        const strongs = formSuccessText.querySelectorAll("strong");
        strongs[0].textContent = name;
        strongs[1].textContent = city;
        formSuccessText.querySelector("span").textContent = `${sector.toLowerCase()} (${type.toLowerCase()})`;
      }

      quoteForm.classList.add("hidden");
      if (formSuccess) formSuccess.classList.add("visible");
    });
  }

  if (resetForm && quoteForm && formSuccess) {
    resetForm.addEventListener("click", () => {
      quoteForm.reset();
      formSuccess.classList.remove("visible");
      quoteForm.classList.remove("hidden");
      $$(".field-input", quoteForm).forEach((inp) => clearFieldError(inp.id));
    });
  }
})();
