(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");
  const yearEl = document.getElementById("year");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const vcard = document.getElementById("vcard");
  const flipBtn = document.getElementById("flip-card");
  const addContact = document.getElementById("add-contact");
  const downloadCard = document.getElementById("download-card");
  const shareCard = document.getElementById("share-card");
  const cardFeedback = document.getElementById("card-feedback");
  const printCardBtn = document.getElementById("print-card");

  const CONTACT_EMAIL =
    cfg.email ||
    (window.PortfolioI18n && window.PortfolioI18n.CONTACT_EMAIL) ||
    "hassane7toure@gmail.com";
  const CONTACT_PHONE = cfg.phone || "+224622325888";
  const CONTACT_PHONE_DISPLAY = cfg.phoneDisplay || "+224 622 32 58 88";
  const SITE_URL = (cfg.canonicalUrl || window.location.href.split("#")[0]).replace(/\/?$/, "/");
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applySiteConfig() {
    document.querySelectorAll("[data-site-phone]").forEach(function (el) {
      el.textContent = CONTACT_PHONE_DISPLAY;
      if (el.tagName === "A") el.setAttribute("href", "tel:" + CONTACT_PHONE);
    });
    document.querySelectorAll("[data-site-email]").forEach(function (el) {
      el.textContent = CONTACT_EMAIL;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    });
    document.querySelectorAll("[data-site-web]").forEach(function (el) {
      el.textContent = SITE_URL.replace(/^https?:\/\//, "");
      if (el.tagName === "A") {
        el.href = SITE_URL;
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
    document.querySelectorAll("[data-site-linkedin]").forEach(function (el) {
      if (el.tagName === "A" && cfg.linkedin) {
        el.href = cfg.linkedin;
      }
    });
    document.querySelectorAll("[data-site-whatsapp]").forEach(function (el) {
      if (el.tagName === "A" && cfg.whatsapp) {
        el.href = cfg.whatsapp;
      }
    });

    if (cfg.stats) {
      document.querySelectorAll("[data-count]").forEach(function (el) {
        const key = el.getAttribute("data-stat");
        if (key && cfg.stats[key] != null) {
          el.setAttribute("data-count", String(cfg.stats[key]));
        }
      });
    }
  }

  applySiteConfig();

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.getAttribute("data-lang-btn");
      if (window.PortfolioI18n) {
        window.PortfolioI18n.setLang(lang);
      }
    });
  });

  function setHeaderScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", setHeaderScrolled, { passive: true });
  setHeaderScrolled();

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open");
      document.body.style.overflow = expanded ? "" : "hidden";
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window && !REDUCED_MOTION) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window && !REDUCED_MOTION) {
    const countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute("data-count") || "0");
          const duration = 1200;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(target * eased)) + (target >= 10 ? "+" : "");
            if (progress < 1) requestAnimationFrame(tick);
          }

          requestAnimationFrame(tick);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) {
      countObserver.observe(el);
    });
  } else {
    counters.forEach(function (el) {
      const target = el.getAttribute("data-count") || "0";
      el.textContent = Number(target) >= 10 ? target + "+" : target;
    });
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      projectCards.forEach(function (card) {
        const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
        const show = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  if (flipBtn && vcard) {
    flipBtn.addEventListener("click", function () {
      vcard.classList.toggle("is-flipped");
    });
  }

  if (printCardBtn) {
    printCardBtn.addEventListener("click", function () {
      window.print();
    });
  }

  function buildVCard() {
    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:" + (cfg.familyName || "TOURE") + ";" + (cfg.givenName || "Alhassane") + ";;;",
      "FN:" + (cfg.name || "Alhassane TOURE"),
      "TITLE:" + (cfg.title || "Ingénieur logiciel & Architecte logiciel"),
      "TEL;TYPE=CELL:" + CONTACT_PHONE,
      "EMAIL;TYPE=INTERNET:" + CONTACT_EMAIL,
      "ADR;TYPE=HOME:;;Conakry;;;;Guinée",
      "NOTE:" + (cfg.tagline || "Conception · Développement · Architecture · UI/UX · Déploiement"),
      "URL:" + SITE_URL,
      cfg.linkedin ? "X-SOCIALPROFILE;TYPE=linkedin:" + cfg.linkedin : "",
      "END:VCARD",
    ]
      .filter(Boolean)
      .join("\r\n");
  }

  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  if (addContact) {
    const vcf = buildVCard();
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    addContact.href = URL.createObjectURL(blob);
  }

  if (downloadCard) {
    downloadCard.addEventListener("click", function () {
      downloadTextFile("Alhassane_TOURE.vcf", buildVCard(), "text/vcard;charset=utf-8");
      if (cardFeedback) {
        const lang = localStorage.getItem("portfolio-lang") || "fr";
        cardFeedback.textContent =
          lang === "en" ? "Business card downloaded." : "Carte de visite téléchargée.";
        cardFeedback.className = "form-feedback is-success";
      }
    });
  }

  if (shareCard) {
    shareCard.addEventListener("click", async function () {
      const shareData = {
        title: (cfg.name || "Alhassane TOURE") + " — " + (cfg.title || ""),
        text:
          (cfg.name || "Alhassane TOURE") +
          " — " +
          (cfg.title || "") +
          "\n" +
          CONTACT_PHONE_DISPLAY +
          "\n" +
          CONTACT_EMAIL,
        url: SITE_URL + (cfg.cardShareHash || "#carte").replace(/^#/, "#"),
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareData.text + "\n" + shareData.url);
          if (cardFeedback) {
            const lang = localStorage.getItem("portfolio-lang") || "fr";
            cardFeedback.textContent =
              lang === "en" ? "Link copied to clipboard." : "Lien copié dans le presse-papiers.";
            cardFeedback.className = "form-feedback is-success";
          }
        }
      } catch (err) {
        /* user cancelled share */
      }
    });
  }

  function getFormStrings() {
    const lang = localStorage.getItem("portfolio-lang") || "fr";
    if (window.PortfolioI18n) {
      return window.PortfolioI18n.t(lang).form;
    }
    return {
      error: "Veuillez remplir tous les champs correctement.",
      success: "Votre client mail va s'ouvrir avec le message prérempli.",
      subjectPrefix: "Contact portfolio — ",
      bodyName: "Nom : ",
      bodyEmail: "E-mail : ",
      bodyPhone: "Téléphone : ",
      bodyCompany: "Entreprise : ",
      bodyType: "Type de projet : ",
      bodyBudget: "Budget : ",
    };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (formFeedback) {
        formFeedback.textContent = "";
        formFeedback.className = "form-feedback";
      }

      const strings = getFormStrings();
      const nom = document.getElementById("nom");
      const email = document.getElementById("email");
      const telephone = document.getElementById("telephone");
      const entreprise = document.getElementById("entreprise");
      const typeProjet = document.getElementById("type-projet");
      const budget = document.getElementById("budget");
      const message = document.getElementById("message");

      [nom, email, typeProjet, message].forEach(function (field) {
        if (field) field.classList.remove("is-invalid");
      });

      let valid = true;
      if (!nom.value.trim()) {
        nom.classList.add("is-invalid");
        valid = false;
      }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add("is-invalid");
        valid = false;
      }
      if (!typeProjet.value) {
        typeProjet.classList.add("is-invalid");
        valid = false;
      }
      if (!message.value.trim()) {
        message.classList.add("is-invalid");
        valid = false;
      }

      if (!valid) {
        if (formFeedback) {
          formFeedback.textContent = strings.error;
          formFeedback.classList.add("is-error");
        }
        return;
      }

      const subject = encodeURIComponent(strings.subjectPrefix + nom.value.trim());
      const body = encodeURIComponent(
        strings.bodyName +
          nom.value.trim() +
          "\n" +
          strings.bodyEmail +
          email.value.trim() +
          "\n" +
          strings.bodyPhone +
          (telephone.value.trim() || "—") +
          "\n" +
          strings.bodyCompany +
          (entreprise.value.trim() || "—") +
          "\n" +
          strings.bodyType +
          typeProjet.options[typeProjet.selectedIndex].text +
          "\n" +
          strings.bodyBudget +
          (budget.value || "—") +
          "\n\n" +
          message.value.trim()
      );

      window.location.href =
        "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;

      if (formFeedback) {
        formFeedback.textContent = strings.success;
        formFeedback.classList.add("is-success");
      }
      contactForm.reset();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: REDUCED_MOTION ? "auto" : "smooth" });
    });
  });
})();
