/* Katha Clips — Main Application Logic (Vanilla JS, no Vite / no React) */
(function () {
  "use strict";

  const KC = window.KC;
  const SITE = KC.SITE_CONFIG;
  const ICONS = KC.ICONS;
  const STORAGE_KEY = "katha-theme";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ------------------------------------------------------------------ Theme */
  function initTheme() {
    const toggleBtn = document.getElementById("kc-theme-toggle");
    if (!toggleBtn) return;

    const applyTheme = function (theme) {
      const isDark = theme === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      localStorage.setItem(STORAGE_KEY, theme);

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", isDark ? "#111319" : "#F7F6F2");
      }

      const label = isDark ? "Switch to light mode" : "Switch to dark mode";
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute("title", label);
      toggleBtn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    };

    const initial = localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
    applyTheme(initial);

    toggleBtn.addEventListener("click", function () {
      const currentDark = document.documentElement.classList.contains("dark");
      applyTheme(currentDark ? "light" : "dark");
    });
  }

  /* ----------------------------------------------------------------- Navbar */
  function initNavbar() {
    const header = document.getElementById("kc-navbar");
    const mobileToggle = document.getElementById("kc-mobile-toggle");
    const mobileDrawer = document.getElementById("mobile-nav");
    if (!header) return;

    const onScroll = function () {
      header.classList.toggle("kc-navbar--scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (mobileToggle && mobileDrawer) {
      let mobileOpen = false;

      const setMobileOpen = function (open) {
        mobileOpen = open;
        mobileDrawer.hidden = !open;
        mobileToggle.setAttribute("aria-expanded", String(open));
        mobileToggle.setAttribute(
          "aria-label",
          open ? "Close navigation menu" : "Open navigation menu",
        );
        mobileToggle.innerHTML = open ? ICONS.close : ICONS.menu;
      };

      mobileToggle.addEventListener("click", function () {
        setMobileOpen(!mobileOpen);
      });

      mobileDrawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMobileOpen(false);
        });
      });

      window.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
      });
    }
  }

  /* --------------------------------------------------------- Scroll Reveals */
  function initReveals() {
    const elements = document.querySelectorAll(".kc-reveal");
    if (!elements.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.setAttribute("data-visible", "true");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -48px 0px" },
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------ About */
  function renderAboutPillars() {
    const container = document.getElementById("kc-about-pillars");
    if (!container) return;

    container.innerHTML = KC.ABOUT_PILLARS.map(function (pillar) {
      return (
        '<li class="kc-pillar">' +
        '<span class="kc-pillar__index">' + escapeHtml(pillar.index) + "</span>" +
        '<span class="kc-pillar__title">' + escapeHtml(pillar.label) + "</span>" +
        '<span class="kc-pillar__note">' + escapeHtml(pillar.note) + "</span>" +
        "</li>"
      );
    }).join("");
  }

  /* --------------------------------------------------------------- Services */
  function initServices(onSelectServiceForInquiry) {
    const list = document.getElementById("kc-services-list");
    if (!list) return;

    let activeIndex = 0;

    list.innerHTML = KC.STUDIO_SERVICES.map(function (service, idx) {
      const isOpen = idx === activeIndex;
      return (
        '<div class="kc-service-item" data-index="' + idx + '">' +
        '<button type="button" aria-expanded="' + isOpen + '" class="kc-service-trigger">' +
        '<div class="kc-service-row">' +
        '<div class="kc-service-row__num-col">' +
        '<span class="kc-service-num' + (isOpen ? " kc-service-num--open" : "") + '">' + escapeHtml(service.number) + "</span>" +
        '<span class="kc-service-cat-mobile">' + escapeHtml(service.category) + "</span>" +
        "</div>" +
        '<div class="kc-service-row__title-col">' +
        '<h3 class="kc-service-title' + (isOpen ? " kc-service-title--open" : "") + '">' + escapeHtml(service.title) + "</h3>" +
        "</div>" +
        '<div class="kc-service-row__cat-desktop">' +
        '<span class="kc-service-cat-label">' + escapeHtml(service.category) + "</span>" +
        "</div>" +
        '<div class="kc-service-row__dot-col">' +
        '<span aria-hidden="true" class="kc-service-dot' + (isOpen ? " kc-service-dot--open" : "") + '"></span>' +
        "</div>" +
        "</div>" +
        "</button>" +
        '<div class="kc-service-panel' + (isOpen ? " kc-service-panel--open" : "") + '">' +
        '<div class="kc-service-panel__overflow">' +
        '<div class="kc-service-panel__grid">' +
        '<div class="kc-service-panel__desc-col">' +
        '<p class="kc-service-panel__desc">' + escapeHtml(service.description) + "</p>" +
        "</div>" +
        '<div class="kc-service-panel__meta-col">' +
        '<p class="kc-service-panel__deliverables">' + escapeHtml(service.deliverables) + "</p>" +
        "<div>" +
        '<a href="#collaborate" data-service-title="' + escapeHtml(service.title) + '" class="kc-service-discuss">' +
        "<span>Discuss this service</span>" +
        ICONS.arrowUpRight("") +
        "</a>" +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>"
      );
    }).join("");

    const items = list.querySelectorAll(".kc-service-item");

    const setActive = function (idx) {
      activeIndex = idx;
      items.forEach(function (item, i) {
        const isOpen = i === activeIndex;
        const trigger = item.querySelector(".kc-service-trigger");
        const num = item.querySelector(".kc-service-num");
        const title = item.querySelector(".kc-service-title");
        const dot = item.querySelector(".kc-service-dot");
        const panel = item.querySelector(".kc-service-panel");
        if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));
        if (num) num.classList.toggle("kc-service-num--open", isOpen);
        if (title) title.classList.toggle("kc-service-title--open", isOpen);
        if (dot) dot.classList.toggle("kc-service-dot--open", isOpen);
        if (panel) panel.classList.toggle("kc-service-panel--open", isOpen);
      });
    };

    items.forEach(function (item, idx) {
      item.addEventListener("mouseenter", function () {
        setActive(idx);
      });
      const trigger = item.querySelector(".kc-service-trigger");
      if (trigger) {
        trigger.addEventListener("click", function () {
          setActive(idx);
        });
      }
      const discuss = item.querySelector(".kc-service-discuss");
      if (discuss) {
        discuss.addEventListener("click", function () {
          onSelectServiceForInquiry(discuss.getAttribute("data-service-title"));
        });
      }
    });
  }

  /* ---------------------------------------------------------- Selected Work */
  function buildVideoStageMarkup(project, variant) {
    const stageClass =
      variant === "featured" ? "kc-stage kc-stage--featured" : "kc-stage kc-stage--supporting";
    return (
      '<div class="' + stageClass + '" data-stage>' +
      '<video src="' + escapeHtml(project.videoSrc) + '" poster="' + escapeHtml(project.posterSrc) + '" muted loop playsinline preload="metadata" class="kc-stage__video"></video>' +
      '<div class="kc-stage__top-bar">' +
      '<span class="kc-stage__badge">' + escapeHtml(project.slotLabel) + "</span>" +
      '<span class="kc-stage__duration">' + escapeHtml(project.duration) + "</span>" +
      "</div>" +
      '<div class="kc-stage__bottom-bar">' +
      '<div class="kc-stage__play-row">' +
      '<span class="kc-stage__play-circle">' + ICONS.play + "</span>" +
      '<span class="kc-stage__play-label" data-play-label>Watch Film</span>' +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function initWork() {
    const featuredContainer = document.getElementById("kc-featured-work");
    const supportingContainer = document.getElementById("kc-supporting-work");
    const modal = document.getElementById("kc-video-modal");
    const modalDialog = document.getElementById("kc-modal-dialog");
    const modalClose = document.getElementById("kc-modal-close");
    const modalVideo = document.getElementById("kc-modal-video");
    const modalHeaderLabel = document.getElementById("kc-modal-header-label");
    const modalMeta = document.getElementById("kc-modal-meta");
    const modalTitle = document.getElementById("modal-project-title");
    const modalSummary = document.getElementById("kc-modal-summary");
    const modalTreatment = document.getElementById("kc-modal-treatment");
    const modalCommission = document.getElementById("kc-modal-commission");

    if (!featuredContainer || !supportingContainer) return;

    const featured =
      KC.STUDIO_PROJECTS.find(function (p) {
        return p.featured;
      }) || KC.STUDIO_PROJECTS[0];
    const supporting = KC.STUDIO_PROJECTS.filter(function (p) {
      return p.id !== featured.id;
    });

    featuredContainer.innerHTML =
      '<article class="kc-featured-card">' +
      '<div class="kc-featured-card__grid">' +
      '<button type="button" data-open-project="' + escapeHtml(featured.id) + '" class="kc-featured-card__media-btn" aria-label="Watch featured film: ' + escapeHtml(featured.title) + '">' +
      buildVideoStageMarkup(featured, "featured") +
      "</button>" +
      '<div class="kc-featured-card__body">' +
      "<div>" +
      '<div class="kc-featured-card__meta-row">' +
      '<span class="kc-featured-card__kicker">' + escapeHtml(featured.brand) + " · " + escapeHtml(featured.category) + "</span>" +
      '<span class="kc-featured-card__specs">' + escapeHtml(featured.aspect) + " · " + escapeHtml(featured.duration) + "</span>" +
      "</div>" +
      '<h3 class="kc-featured-card__title">' + escapeHtml(featured.title) + "</h3>" +
      '<p class="kc-featured-card__summary">' + escapeHtml(featured.summary) + "</p>" +
      '<div class="kc-featured-card__treatment">' +
      '<p class="kc-treatment-label">Creative Direction</p>' +
      '<p class="kc-treatment-copy">' + escapeHtml(featured.treatment) + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="kc-featured-card__footer">' +
      '<button type="button" data-open-project="' + escapeHtml(featured.id) + '" class="kc-btn-primary kc-featured-watch-btn">' +
      ICONS.volume2 +
      "<span>Watch with Sound</span>" +
      "</button>" +
      '<a href="#collaborate" class="kc-featured-commission-link">' +
      "<span>Commission Similar Film</span>" +
      ICONS.arrowUpRight("") +
      "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>";

    supportingContainer.innerHTML = supporting
      .map(function (project) {
        return (
          '<article class="kc-work-card">' +
          '<button type="button" data-open-project="' + escapeHtml(project.id) + '" class="kc-work-card__btn" aria-label="Watch film: ' + escapeHtml(project.title) + '">' +
          buildVideoStageMarkup(project, "supporting") +
          '<div class="kc-work-card__body">' +
          "<div>" +
          '<div class="kc-work-card__meta">' +
          '<p class="kc-work-card__brand">' + escapeHtml(project.brand) + "</p>" +
          '<span class="kc-work-card__specs">' + escapeHtml(project.aspect) + " · " + escapeHtml(project.duration) + "</span>" +
          "</div>" +
          '<h3 class="kc-work-card__title">' + escapeHtml(project.title) + "</h3>" +
          '<p class="kc-work-card__category">' + escapeHtml(project.category) + "</p>" +
          '<p class="kc-work-card__summary">' + escapeHtml(project.summary) + "</p>" +
          "</div>" +
          '<div class="kc-work-card__footer">' +
          '<span class="kc-work-card__watch-text">Watch Reel</span>' +
          ICONS.arrowUpRight("kc-work-card__arrow") +
          "</div>" +
          "</div>" +
          "</button>" +
          "</article>"
        );
      })
      .join("");

    // Hover-to-preview handlers
    document.querySelectorAll("[data-stage]").forEach(function (stage) {
      const video = stage.querySelector("video");
      const label = stage.querySelector("[data-play-label]");
      if (!video) return;

      stage.addEventListener("mouseenter", function () {
        if (label) label.textContent = "Click for Sound";
        video.play().catch(function () {});
      });

      stage.addEventListener("mouseleave", function () {
        if (label) label.textContent = "Watch Film";
        video.pause();
        video.currentTime = 0;
      });
    });

    const closeModal = function () {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (modalVideo) {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.load();
      }
    };

    const openModal = function (projectId) {
      const project = KC.STUDIO_PROJECTS.find(function (p) {
        return p.id === projectId;
      });
      if (!project || !modal) return;

      modalHeaderLabel.textContent = project.slotLabel + " · " + project.brand;
      modalMeta.textContent =
        project.category + " · " + project.aspect + " · " + project.duration;
      modalTitle.textContent = project.title;
      modalSummary.textContent = project.summary;
      modalTreatment.textContent = project.treatment;

      if (modalVideo) {
        modalVideo.poster = project.posterSrc;
        modalVideo.src = project.videoSrc;
        modalVideo.play().catch(function () {});
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    document.querySelectorAll("[data-open-project]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.getAttribute("data-open-project"));
      });
    });

    if (modal) {
      modal.addEventListener("click", closeModal);
    }
    if (modalDialog) {
      modalDialog.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }
    if (modalClose) {
      modalClose.addEventListener("click", closeModal);
    }
    if (modalCommission) {
      modalCommission.addEventListener("click", closeModal);
    }
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ------------------------------------------------------------ Collaborate */
  function createCollaborateController() {
    const root = document.getElementById("kc-collaborate-root");
    if (!root) return { open: function () {} };

    const totalQuestions = KC.DISCOVERY_QUESTIONS.length;
    const state = {
      isOpen: false,
      stepIndex: 0,
      stepError: null,
      answers: {
        need: [],
        subject: "",
        scope: "",
        budget: "",
      },
      name: "",
      details: "",
      formError: null,
      submitResult: null,
      copiedBrief: false,
      lastRenderedView: null,
    };

    const getCurrentPayload = function () {
      return {
        name: state.name.trim(),
        details: state.details,
        answers: state.answers,
      };
    };

    const isOptionSelected = function (questionId, label) {
      if (questionId === "need") {
        return state.answers.need.indexOf(label) !== -1;
      }
      return state.answers[questionId] === label;
    };

    const canProceedCurrentStep = function () {
      const q = KC.DISCOVERY_QUESTIONS[state.stepIndex];
      if (!q) return true;
      if (q.id === "need") return state.answers.need.length > 0;
      return Boolean(state.answers[q.id]);
    };

    const resetAll = function () {
      state.answers = { need: [], subject: "", scope: "", budget: "" };
      state.stepIndex = 0;
      state.name = "";
      state.details = "";
      state.stepError = null;
      state.formError = null;
      state.submitResult = null;
      state.copiedBrief = false;
      render();
    };

    const copyBrief = async function () {
      const text = KC.formatInquiryPlainText(getCurrentPayload());
      try {
        await navigator.clipboard.writeText(text);
        state.copiedBrief = true;
        const copyBtn = document.getElementById("kc-copy-brief");
        if (copyBtn) {
          copyBtn.innerHTML = ICONS.check(14, 2, "kc-accent-icon") + "<span>Brief Copied</span>";
        }
        setTimeout(function () {
          state.copiedBrief = false;
          const btn = document.getElementById("kc-copy-brief");
          if (btn) {
            btn.innerHTML = ICONS.copy + "<span>Copy Brief</span>";
          }
        }, 2500);
      } catch (_err) {
        // Clipboard unavailable
      }
    };

    const renderInviteCard = function () {
      return (
        '<div class="kc-invite-card">' +
        '<div aria-hidden="true" class="kc-invite-card__glow"></div>' +
        '<div class="kc-invite-card__content">' +
        '<p class="kc-eyebrow">04 / Collaborate</p>' +
        '<h2 id="collaborate-heading" class="kc-invite-card__heading">' +
        'Have a project in <span class="kc-display kc-services__display">mind?</span>' +
        "</h2>" +
        '<p class="kc-invite-card__lead">Let\'s create something meaningful together.</p>' +
        '<div class="kc-invite-card__cta-wrap">' +
        '<button type="button" id="kc-open-wizard" class="kc-btn-primary kc-invite-card__cta">' +
        "<span>Want to Collaborate?</span>" +
        ICONS.arrowRight +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>"
      );
    };

    const renderProgressBars = function () {
      const bars = [];
      for (let i = 0; i <= totalQuestions; i += 1) {
        const active = i <= state.stepIndex;
        bars.push(
          '<span class="kc-wizard__bar" style="background-color:' +
            (active ? "var(--kc-accent)" : "var(--kc-border)") +
            '"></span>',
        );
      }
      return bars.join("");
    };

    const renderResultScreen = function () {
      const payload = getCurrentPayload();
      const gmailUrl = KC.buildGmailComposeUrl(payload);
      const mailtoHref = KC.buildMailtoHref(payload);

      return (
        '<div class="kc-step-enter kc-result-screen">' +
        '<div class="kc-result-icon">' + ICONS.mail(20) + "</div>" +
        '<h3 class="kc-result-title">' +
        (state.submitResult.popupBlocked
          ? "Send your brief via Gmail"
          : "Ready to send in Gmail") +
        "</h3>" +
        '<p class="kc-result-copy">' + escapeHtml(state.submitResult.message) + "</p>" +
        '<p class="kc-result-recipient">Recipient: <span class="kc-result-recipient__email">' +
        escapeHtml(SITE.contactEmail) +
        "</span></p>" +
        '<div class="kc-result-actions">' +
        '<a href="' + escapeHtml(gmailUrl) + '" target="_blank" rel="noopener noreferrer" class="kc-btn-primary kc-wizard__continue-btn">' +
        "<span>Open Gmail Compose</span>" +
        ICONS.arrowUpRight("") +
        "</a>" +
        '<a href="' + escapeHtml(mailtoHref) + '" class="kc-btn-outline">' +
        ICONS.mail(14) +
        "<span>Default Email App</span>" +
        "</a>" +
        '<button type="button" id="kc-copy-brief" class="kc-btn-outline">' +
        (state.copiedBrief
          ? ICONS.check(14, 2, "kc-accent-icon") + "<span>Brief Copied</span>"
          : ICONS.copy + "<span>Copy Brief</span>") +
        "</button>" +
        "</div>" +
        '<div class="kc-result-subactions">' +
        '<button type="button" id="kc-edit-details" class="kc-btn-subtle">' +
        ICONS.arrowLeft +
        "<span>Edit Details</span>" +
        "</button>" +
        '<button type="button" id="kc-start-over" class="kc-btn-subtle">' +
        ICONS.rotateCcw +
        "<span>Start Over</span>" +
        "</button>" +
        "</div>" +
        "</div>"
      );
    };

    const renderQuestionStep = function (q, animate) {
      const twoCol = q.options.length > 4 ? " kc-options-grid--two-col" : "";
      const optionsHtml = q.options
        .map(function (opt) {
          const selected = isOptionSelected(q.id, opt.label);
          return (
            '<button type="button" role="' + (q.multiSelect ? "checkbox" : "radio") +
            '" aria-checked="' + selected +
            '" data-option-label="' + escapeHtml(opt.label) +
            '" class="kc-option-btn' + (selected ? " kc-option-btn--selected" : "") + '">' +
            '<span class="kc-option-btn__label">' + escapeHtml(opt.label) + "</span>" +
            '<span aria-hidden="true" class="kc-option-btn__indicator ' +
            (q.multiSelect ? "kc-option-btn__indicator--check" : "kc-option-btn__indicator--radio") +
            (selected ? " kc-option-btn__indicator--selected" : "") + '">' +
            (selected ? ICONS.check(12, 2.5) : "") +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      return (
        '<div class="' + (animate ? "kc-step-enter" : "") + '">' +
        '<h3 class="kc-question-title">' + escapeHtml(q.prompt) + "</h3>" +
        '<p class="kc-question-helper">' + escapeHtml(q.helper) + "</p>" +
        '<div class="kc-options-grid' + twoCol + '">' + optionsHtml + "</div>" +
        '<p role="alert" id="kc-step-error" class="kc-error-msg"' + (state.stepError ? "" : " hidden") + ">" +
        (state.stepError ? escapeHtml(state.stepError) : "") + "</p>" +
        '<div class="kc-wizard__actions">' +
        '<button type="button" id="kc-wizard-back" class="kc-btn-ghost">' +
        ICONS.arrowLeft +
        "<span>" + (state.stepIndex === 0 ? "Cancel" : "Back") + "</span>" +
        "</button>" +
        '<button type="button" id="kc-wizard-continue" class="kc-btn-primary kc-wizard__continue-btn">' +
        "<span>Continue</span>" +
        ICONS.arrowRight +
        "</button>" +
        "</div>" +
        "</div>"
      );
    };

    const syncOptionStates = function (q) {
      root.querySelectorAll("[data-option-label]").forEach(function (btn) {
        const label = btn.getAttribute("data-option-label");
        const selected = isOptionSelected(q.id, label);
        btn.setAttribute("aria-checked", String(selected));
        btn.classList.toggle("kc-option-btn--selected", selected);
        const indicator = btn.querySelector(".kc-option-btn__indicator");
        if (indicator) {
          indicator.classList.toggle("kc-option-btn__indicator--selected", selected);
          indicator.innerHTML = selected ? ICONS.check(12, 2.5) : "";
        }
      });
    };

    const syncStepError = function () {
      const errEl = document.getElementById("kc-step-error");
      if (!errEl) return;
      errEl.textContent = state.stepError || "";
      errEl.hidden = !state.stepError;
    };

    const syncFormError = function () {
      const errEl = document.getElementById("kc-form-error");
      if (!errEl) return;
      errEl.textContent = state.formError || "";
      errEl.hidden = !state.formError;
    };

    const renderSummaryStage = function () {
      const summaryRows = [
        { term: "Need", step: 0, value: state.answers.need.join(", ") || "Not selected" },
        { term: "Project Focus", step: 1, value: state.answers.subject || "Not selected" },
        { term: "Expected Scope", step: 2, value: state.answers.scope || "Not selected" },
        { term: "Estimated Budget", step: 3, value: state.answers.budget || "Not selected", last: true },
      ];

      const summaryHtml = summaryRows
        .map(function (row) {
          return (
            '<div class="kc-summary-item' + (row.last ? " kc-summary-item--last" : "") + '">' +
            '<div class="kc-summary-item__top">' +
            '<dt class="kc-summary-item__term">' + escapeHtml(row.term) + "</dt>" +
            '<button type="button" data-edit-step="' + row.step + '" class="kc-summary-edit">Edit</button>' +
            "</div>" +
            '<dd class="kc-summary-item__value">' + escapeHtml(row.value) + "</dd>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<form id="kc-inquiry-form" class="kc-step-enter" novalidate>' +
        '<div class="kc-summary-grid">' +
        '<div class="kc-summary-col">' +
        '<p class="kc-col-kicker">Discovery Summary</p>' +
        '<h3 class="kc-summary-heading">Your project brief</h3>' +
        '<dl class="kc-summary-list">' + summaryHtml + "</dl>" +
        "</div>" +
        '<div class="kc-form-col">' +
        "<div>" +
        '<p class="kc-col-kicker">Your Details</p>' +
        '<p class="kc-form-helper">Complete your details to send your brief directly to ' +
        '<span class="kc-form-helper__email">' + escapeHtml(SITE.contactEmail) + "</span> from your Gmail.</p>" +
        "</div>" +
        '<div>' +
        '<label for="kc-name" class="kc-field-label">Name *</label>' +
        '<input id="kc-name" type="text" required value="' + escapeHtml(state.name) + '" placeholder="Your full name" class="kc-field-control" />' +
        "</div>" +
        "<div>" +
        '<label for="kc-details" class="kc-field-label">Additional Project Details <span class="kc-field-label__optional">(Optional)</span></label>' +
        '<textarea id="kc-details" rows="4" placeholder="Tell us about your launch timeline, references, links, or creative goals..." class="kc-field-control kc-textarea">' + escapeHtml(state.details) + "</textarea>" +
        "</div>" +
        '<p role="alert" id="kc-form-error" class="kc-error-msg kc-error-msg--form"' + (state.formError ? "" : " hidden") + ">" +
        (state.formError ? escapeHtml(state.formError) : "") + "</p>" +
        '<div class="kc-wizard__actions kc-wizard__actions--summary">' +
        '<button type="button" id="kc-wizard-back" class="kc-btn-ghost">' +
        ICONS.arrowLeft +
        "<span>Back</span>" +
        "</button>" +
        '<button type="submit" class="kc-btn-primary kc-wizard__send-btn">' +
        "<span>Send Project Inquiry</span>" +
        ICONS.arrowRight +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>" +
        "</form>"
      );
    };

    const render = function () {
      if (!state.isOpen) {
        state.lastRenderedView = "closed";
        root.innerHTML = renderInviteCard();
        const openBtn = document.getElementById("kc-open-wizard");
        if (openBtn) {
          openBtn.addEventListener("click", function () {
            state.isOpen = true;
            render();
          });
        }
        return;
      }

      const isSummaryStage = state.stepIndex === totalQuestions;
      const currentQuestion = !isSummaryStage ? KC.DISCOVERY_QUESTIONS[state.stepIndex] : null;
      const currentView = state.submitResult
        ? "result"
        : currentQuestion
          ? "q-" + currentQuestion.id
          : "summary";
      const animate = state.lastRenderedView !== currentView;
      state.lastRenderedView = currentView;

      const bodyHtml = state.submitResult
        ? renderResultScreen()
        : currentQuestion
          ? renderQuestionStep(currentQuestion, animate)
          : renderSummaryStage();

      root.innerHTML =
        '<div class="kc-wizard">' +
        '<div class="kc-wizard__head">' +
        '<div class="kc-wizard__head-row">' +
        '<span class="kc-wizard__step-label">' +
        (isSummaryStage
          ? "Final Step · Summary & Contact"
          : "Step " + (state.stepIndex + 1) + " of " + totalQuestions) +
        "</span>" +
        '<button type="button" id="kc-wizard-close" aria-label="Close project discovery questionnaire" class="kc-wizard__close">' +
        "<span>Close</span>" +
        ICONS.close +
        "</button>" +
        "</div>" +
        '<div class="kc-wizard__progress" role="progressbar" aria-valuemin="1" aria-valuemax="' +
        (totalQuestions + 1) +
        '" aria-valuenow="' + (state.stepIndex + 1) + '" aria-label="Questionnaire progress">' +
        renderProgressBars() +
        "</div>" +
        "</div>" +
        '<div class="kc-wizard__body">' + bodyHtml + "</div>" +
        "</div>";

      // Wire events
      const closeBtn = document.getElementById("kc-wizard-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          state.isOpen = false;
          render();
        });
      }

      if (state.submitResult) {
        const copyBtn = document.getElementById("kc-copy-brief");
        const editBtn = document.getElementById("kc-edit-details");
        const restartBtn = document.getElementById("kc-start-over");
        if (copyBtn) copyBtn.addEventListener("click", copyBrief);
        if (editBtn) {
          editBtn.addEventListener("click", function () {
            state.submitResult = null;
            render();
          });
        }
        if (restartBtn) restartBtn.addEventListener("click", resetAll);
        return;
      }

      if (currentQuestion) {
        root.querySelectorAll("[data-option-label]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const label = btn.getAttribute("data-option-label");
            state.stepError = null;
            if (currentQuestion.multiSelect && currentQuestion.id === "need") {
              const idx = state.answers.need.indexOf(label);
              if (idx !== -1) {
                state.answers.need.splice(idx, 1);
              } else {
                state.answers.need.push(label);
              }
            } else {
              state.answers[currentQuestion.id] = label;
            }
            syncOptionStates(currentQuestion);
            syncStepError();
          });
        });

        const backBtn = document.getElementById("kc-wizard-back");
        const contBtn = document.getElementById("kc-wizard-continue");
        if (backBtn) {
          backBtn.addEventListener("click", function () {
            if (state.stepIndex === 0) {
              state.isOpen = false;
            } else {
              state.stepError = null;
              state.stepIndex = Math.max(0, state.stepIndex - 1);
            }
            render();
          });
        }
        if (contBtn) {
          contBtn.addEventListener("click", function () {
            if (!canProceedCurrentStep()) {
              state.stepError = "Please choose at least one option to continue.";
              syncStepError();
              return;
            }
            state.stepError = null;
            state.stepIndex = Math.min(totalQuestions, state.stepIndex + 1);
            render();
          });
        }
        return;
      }

      // Summary & Contact stage events
      root.querySelectorAll("[data-edit-step]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.stepIndex = parseInt(btn.getAttribute("data-edit-step"), 10);
          render();
        });
      });

      const nameInput = document.getElementById("kc-name");
      const detailsInput = document.getElementById("kc-details");
      const backBtn = document.getElementById("kc-wizard-back");
      const form = document.getElementById("kc-inquiry-form");

      if (nameInput) {
        nameInput.addEventListener("input", function () {
          state.name = nameInput.value;
          if (state.formError) {
            state.formError = null;
            syncFormError();
          }
        });
      }
      if (detailsInput) {
        detailsInput.addEventListener("input", function () {
          state.details = detailsInput.value;
        });
      }
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          state.formError = null;
          state.stepIndex = Math.max(0, state.stepIndex - 1);
          render();
        });
      }
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          const trimmedName = state.name.trim();

          if (!trimmedName) {
            state.formError = "Please enter your name.";
            syncFormError();
            if (nameInput) nameInput.focus();
            return;
          }

          state.formError = null;
          syncFormError();
          const gmailUrl = KC.buildGmailComposeUrl(getCurrentPayload());
          const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");
          state.submitResult = {
            popupBlocked: !opened,
            message: opened
              ? "Gmail compose has been opened with your project details addressed to " +
                SITE.contactEmail +
                ". Review and click Send in Gmail to deliver it from your account."
              : "Your project brief is ready for " +
                SITE.contactEmail +
                '. Click "Open Gmail Compose" below to send it directly from your Gmail account.',
          };
          render();
        });
      }
    };

    render();

    return {
      open: function (serviceTitle) {
        state.isOpen = true;
        if (serviceTitle) {
          const mapped = KC.SERVICE_TO_OPTION_MAP[serviceTitle];
          if (mapped && state.answers.need.indexOf(mapped) === -1) {
            state.answers.need.push(mapped);
          }
        }
        render();
      },
    };
  }

  /* ------------------------------------------------------------------- Boot */
  document.addEventListener("DOMContentLoaded", function () {
    const copyrightEl = document.getElementById("kc-copyright");
    if (copyrightEl) copyrightEl.textContent = SITE.copyright;

    initTheme();
    initNavbar();
    renderAboutPillars();
    const collaborate = createCollaborateController();
    initServices(function (serviceTitle) {
      collaborate.open(serviceTitle);
    });
    initWork();

    const heroCollabBtn = document.getElementById("kc-hero-collaborate-btn");
    if (heroCollabBtn) {
      heroCollabBtn.addEventListener("click", function () {
        collaborate.open();
      });
    }

    initReveals();
    if (typeof KC.initPlasma === "function") KC.initPlasma();
    if (typeof KC.initParticles === "function") KC.initParticles();
  });
})();
