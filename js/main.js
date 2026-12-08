/* ==========================================================================
   Al Nihar — Vanilla JS Animations, Slider, Map, Opening Hours & Interactions
   Zero dependencies, runs natively on any static host.
   ========================================================================== */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Lock Hero Height (--hero-height) to prevent mobile browser bar jumps
     ------------------------------------------------------------------------ */
  function initHeroHeight() {
    const root = document.documentElement;
    const setHeight = () => {
      root.style.setProperty("--hero-height", window.innerHeight + "px");
    };
    setHeight();
    window.addEventListener("resize", setHeight, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Split Section Headings for Masked Line Reveal (skip Hero H1 which uses 0.8s fade-up)
     ------------------------------------------------------------------------ */
  function prepareTitleReveals() {
    const headings = document.querySelectorAll("[data-title-reveal]");
    headings.forEach((el) => {
      const targets = el.matches("h2") ? [el] : Array.from(el.querySelectorAll("h2"));
      targets.forEach((heading) => {
        if (heading.dataset.linesPrepared === "true") return;
        if (heading.querySelector(".award__line")) {
          const lines = Array.from(heading.querySelectorAll(".award__line"));
          lines.forEach((line, idx) => {
            const mask = document.createElement("span");
            mask.className = "title-reveal-line-mask";
            const inner = document.createElement("span");
            inner.className = "title-reveal-line";
            inner.style.transitionDelay = `${idx * 0.09}s`;
            inner.innerHTML = line.innerHTML;
            line.innerHTML = "";
            mask.appendChild(inner);
            line.appendChild(mask);
          });
          heading.dataset.linesPrepared = "true";
          return;
        }

        const rawHtml = heading.innerHTML.trim();
        const parts = rawHtml.split(/<br\s*\/?>/i);
        heading.innerHTML = "";
        parts.forEach((part, idx) => {
          const mask = document.createElement("span");
          mask.className = "title-reveal-line-mask";
          const line = document.createElement("span");
          line.className = "title-reveal-line";
          line.style.transitionDelay = `${idx * 0.1}s`;
          line.innerHTML = part.trim();
          mask.appendChild(line);
          heading.appendChild(mask);
        });
        heading.dataset.linesPrepared = "true";
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Page-Load 0.8s Hero Fade-Up & Scroll Intersection Reveals
     ------------------------------------------------------------------------ */
  function initReveals() {
    const loader = document.getElementById("loader");
    const hero = document.querySelector(".hero");

    const finishIntro = () => {
      if (loader) loader.classList.add("is-done");
      document.body.classList.add("nav-in");
      if (hero) {
        window.requestAnimationFrame(() => {
          hero.classList.add("is-ready");
        });
      }
    };

    if (reducedMotion) {
      finishIntro();
    } else {
      window.setTimeout(finishIntro, 180);
    }

    const revealTargets = document.querySelectorAll(
      "[data-title-reveal], [data-text-reveal], [data-slide-in]"
    );

    if (!("IntersectionObserver" in window) || reducedMotion) {
      revealTargets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Direction Header Hide / Reveal
     ------------------------------------------------------------------------ */
  function initScrollDirection() {
    let lastY = window.scrollY;
    let ticking = false;
    const menuToggle = document.querySelector("[data-menu-toggle]");

    function update() {
      const y = Math.max(window.scrollY, 0);
      const isMenuOpen = menuToggle && menuToggle.getAttribute("aria-expanded") === "true";
      if (!isMenuOpen && Math.abs(y - lastY) >= 8) {
        document.body.setAttribute("data-scrolling-direction", y > lastY ? "down" : "up");
        document.body.setAttribute("data-scrolling-started", y > 60 ? "true" : "false");
        lastY = y;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. Fullscreen Nav Drawer & Quick-Section Pill Toggle
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const menuPanel = document.querySelector("[data-menu-panel]");
    const menuBackdrop = document.querySelector("[data-menu-backdrop]");

    const setMenuOpen = (open) => {
      if (!menuToggle || !menuPanel || !menuBackdrop) return;
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuPanel.classList.toggle("is-open", open);
      menuBackdrop.classList.toggle("is-open", open);
      if (open) {
        document.body.setAttribute("data-scrolling-direction", "up");
      }
    };

    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });
    }

    if (menuBackdrop) {
      menuBackdrop.addEventListener("click", () => setMenuOpen(false));
    }

    if (menuPanel) {
      menuPanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });
    }

    const sectionToggle = document.querySelector("[data-section-toggle]");
    const sectionBtn = document.querySelector("[data-section-toggle-btn]");

    if (sectionToggle && sectionBtn) {
      sectionBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = !sectionToggle.classList.contains("is-open");
        sectionToggle.classList.toggle("is-open", open);
        sectionBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });

      document.addEventListener("click", (e) => {
        if (!sectionToggle.contains(e.target)) {
          sectionToggle.classList.remove("is-open");
          sectionBtn.setAttribute("aria-expanded", "false");
        }
      });

      sectionToggle.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          sectionToggle.classList.remove("is-open");
          sectionBtn.setAttribute("aria-expanded", "false");
          const filterTarget = link.getAttribute("data-jump-filter");
          if (filterTarget) {
            const tab = document.querySelector(`.menu-section-tab[data-filter="${filterTarget}"]`);
            if (tab) tab.click();
          }
        });
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        if (sectionToggle && sectionBtn) {
          sectionToggle.classList.remove("is-open");
          sectionBtn.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Hero Parallax Scroll Effect
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (reducedMotion) return;
    const triggers = document.querySelectorAll('[data-parallax="trigger"]');
    if (!triggers.length) return;

    let ticking = false;
    const update = () => {
      triggers.forEach((trigger) => {
        const target = trigger.querySelector('[data-parallax="target"]');
        if (!target) return;
        const rect = trigger.getBoundingClientRect();
        const maxShift = parseFloat(trigger.getAttribute("data-parallax-end") || "16");
        const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
        target.style.transform = `translate3d(0, ${(progress * maxShift).toFixed(2)}%, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Interactive Okhla Head Store Locator Map
     ------------------------------------------------------------------------ */
  function initStoreLocator() {
    const locators = document.querySelectorAll("[data-locator-init]");
    if (!locators.length) return;

    const sectionInfo = {
      smash: {
        title: "Al Nihar · Section 01 Smash Grill",
        address: "T-272, Gopal Apartment, Okhla TTI Road, Tikona Park, New Delhi 110025",
        meta: "Buff, Chicken & Mutton Smash Burgers · Loaded Peri Fries · 1 PM – 11 PM",
      },
      berry: {
        title: "Al Nihar · Section 02 Berry Bar",
        address: "T-272, Gopal Apartment, Okhla TTI Road, Tikona Park, New Delhi 110025",
        meta: "London Viral Strawberry Chocolate Cups · Pistachio & Belgian Drizzle",
      },
    };

    locators.forEach((root) => {
      const canvas = root.querySelector("[data-locator-canvas]");
      const grid = root.querySelector("[data-locator-grid]");
      const markers = root.querySelectorAll("[data-locator-marker]");
      const titleEl = root.querySelector("[data-locator-title]");
      const addrEl = root.querySelector("[data-locator-address]");
      const metaEl = root.querySelector("[data-locator-meta]");
      const zoomBtns = root.querySelectorAll("[data-map-zoom]");

      let scale = 1;
      let panX = 0;
      let panY = 0;
      let dragging = false;
      let startX = 0;
      let startY = 0;

      const applyTransform = () => {
        if (grid) {
          grid.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
        }
      };

      markers.forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-locator-marker");
          markers.forEach((m) => m.setAttribute("data-active", m === btn ? "true" : "false"));
          const data = sectionInfo[key];
          if (data) {
            if (titleEl) titleEl.textContent = data.title;
            if (addrEl) addrEl.textContent = data.address;
            if (metaEl) metaEl.textContent = data.meta;
          }
        });
      });

      zoomBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const action = btn.getAttribute("data-map-zoom");
          if (action === "in") scale = Math.min(1.8, +(scale + 0.2).toFixed(2));
          if (action === "out") scale = Math.max(0.9, +(scale - 0.2).toFixed(2));
          if (action === "reset") {
            scale = 1;
            panX = 0;
            panY = 0;
          }
          applyTransform();
        });
      });

      if (canvas) {
        canvas.addEventListener("pointerdown", (e) => {
          if (e.target.closest("[data-locator-marker]")) return;
          dragging = true;
          startX = e.clientX - panX;
          startY = e.clientY - panY;
        });

        window.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          panX = Math.max(-90, Math.min(90, e.clientX - startX));
          panY = Math.max(-70, Math.min(70, e.clientY - startY));
          applyTransform();
        });

        window.addEventListener("pointerup", () => {
          dragging = false;
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Four Tilted Vibe Cards Focus Hover (.personen)
     ------------------------------------------------------------------------ */
  function initFocusHover() {
    document.querySelectorAll("[data-init-focus-hover]").forEach((section) => {
      const cards = section.querySelectorAll(".card");
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          section.classList.add("has-focus");
          cards.forEach((c) => c.classList.toggle("is-focused", c === card));
        });
        card.addEventListener("mouseleave", () => {
          section.classList.remove("has-focus");
          card.classList.remove("is-focused");
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Overlapping Horizontal Menu Slider (>= 640px) & 1-Col Stack (< 640px)
     ------------------------------------------------------------------------ */
  function initOverlapSlider() {
    const wraps = document.querySelectorAll("[data-overlap-slider-init]");
    if (!wraps.length) return;

    const mobileQuery = window.matchMedia("(max-width: 639px)");

    wraps.forEach((wrap) => {
      const scaleTarget = parseFloat(wrap.getAttribute("data-scale") || "0.48");
      const rotateTarget = parseFloat(wrap.getAttribute("data-rotate") || "-8");
      const collection = wrap.querySelector("[data-overlap-slider-collection]");
      const list = wrap.querySelector("[data-overlap-slider-list]");
      const allItems = Array.from(wrap.querySelectorAll("[data-overlap-slider-item]"));
      const prevBtn = document.querySelector("[data-slider-prev]");
      const nextBtn = document.querySelector("[data-slider-next]");
      const filterTabs = document.querySelectorAll(".menu-section-tab[data-filter]");

      if (!collection || !list || !allItems.length) return;

      let activeItems = allItems;
      let stepWidth = 0;
      let maxOffset = 0;
      let currentX = 0;
      let targetX = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartOffset = 0;

      const resetMobileStyles = () => {
        list.style.transform = "";
        allItems.forEach((item) => {
          item.style.transform = "";
          item.style.opacity = "";
          item.style.zIndex = "";
        });
      };

      const measure = () => {
        activeItems = allItems.filter((item) => !item.classList.contains("is-hidden-filter"));
        if (mobileQuery.matches) {
          resetMobileStyles();
          return;
        }
        if (!activeItems.length) return;
        const first = activeItems[0];
        const rect = first.getBoundingClientRect();
        const style = window.getComputedStyle(first);
        const marginRight = parseFloat(style.marginRight) || 0;
        stepWidth = rect.width + marginRight;
        maxOffset = Math.max(0, stepWidth * Math.max(0, activeItems.length - 1));
        targetX = Math.min(targetX, maxOffset);
        currentX = Math.min(currentX, maxOffset);
      };

      const render = () => {
        if (!mobileQuery.matches) {
          currentX += (targetX - currentX) * 0.16;
          if (Math.abs(targetX - currentX) < 0.25) currentX = targetX;

          list.style.transform = `translate3d(${-currentX}px, 0, 0)`;

          activeItems.forEach((item, index) => {
            const itemStart = index * stepWidth;
            const passed = Math.max(0, currentX - itemStart);
            const ratio = stepWidth > 0 ? Math.min(passed / stepWidth, 1) : 0;
            const scale = 1 - (1 - scaleTarget) * ratio;
            const rot = rotateTarget * ratio;
            item.style.transform = `translate3d(${passed}px, 0, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
            item.style.opacity = ratio > 0.92 ? "0.2" : "1";
            item.style.zIndex = String(index + 1);
          });
        }

        window.requestAnimationFrame(render);
      };

      measure();
      window.addEventListener("resize", measure, { passive: true });
      window.requestAnimationFrame(render);

      collection.addEventListener("pointerdown", (e) => {
        if (mobileQuery.matches) return;
        isDragging = true;
        dragStartX = e.clientX;
        dragStartOffset = targetX;
      });

      window.addEventListener("pointermove", (e) => {
        if (!isDragging || mobileQuery.matches) return;
        const delta = dragStartX - e.clientX;
        targetX = Math.max(0, Math.min(maxOffset, dragStartOffset + delta));
      });

      window.addEventListener("pointerup", () => {
        if (!isDragging) return;
        isDragging = false;
        if (stepWidth > 0 && !mobileQuery.matches) {
          targetX = Math.round(targetX / stepWidth) * stepWidth;
          targetX = Math.max(0, Math.min(maxOffset, targetX));
        }
      });

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          measure();
          targetX = Math.max(0, targetX - stepWidth);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          measure();
          targetX = Math.min(maxOffset, targetX + stepWidth);
        });
      }

      filterTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const cat = tab.getAttribute("data-filter");
          filterTabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", active ? "true" : "false");
          });
          allItems.forEach((item) => {
            const match = cat === "all" || item.getAttribute("data-category") === cat;
            item.classList.toggle("is-hidden-filter", !match);
          });
          targetX = 0;
          currentX = 0;
          measure();
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Menu Page Section Filter Grid
     ------------------------------------------------------------------------ */
  function initMenuPageFilter() {
    const buttons = document.querySelectorAll("[data-menu-page-filter]");
    const grid = document.querySelector("[data-menu-page-grid]");
    if (!buttons.length || !grid) return;

    const cards = Array.from(grid.querySelectorAll(".menu-item-card"));
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-menu-page-filter");
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        cards.forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-category") === cat;
          card.classList.toggle("is-hidden-filter", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Momentum Hover Inertia on Instagram Gallery
     ------------------------------------------------------------------------ */
  function initMomentumHover() {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const containers = document.querySelectorAll("[data-momentum-hover-init]");
    if (!containers.length) return;

    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let lastTime = performance.now();

    window.addEventListener(
      "pointermove",
      (e) => {
        const now = performance.now();
        const dt = Math.max(now - lastTime, 8);
        velX = Math.max(-30, Math.min(30, ((e.clientX - lastX) / dt) * 16));
        velY = Math.max(-30, Math.min(30, ((e.clientY - lastY) / dt) * 16));
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
      },
      { passive: true }
    );

    containers.forEach((container) => {
      container.querySelectorAll("[data-momentum-hover-element]").forEach((el) => {
        const target = el.querySelector("[data-momentum-hover-target]");
        if (!target) return;

        el.addEventListener("mouseenter", () => {
          const kickX = Math.max(-18, Math.min(18, velX * 0.9));
          const kickY = Math.max(-18, Math.min(18, velY * 0.9));
          const kickRot = Math.max(-8, Math.min(8, (velX - velY) * 0.25));
          target.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";
          target.style.transform = `translate3d(${kickX}px, ${kickY}px, 0) rotate(${kickRot}deg) scale(1.03)`;

          window.setTimeout(() => {
            target.style.transition = "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)";
            target.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
          }, 180);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Click Shards Burst Effect on Primary Buttons
     ------------------------------------------------------------------------ */
  function initClickShards() {
    if (reducedMotion) return;
    const layer = document.createElement("div");
    layer.className = "click-shards";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn.primary");
      if (!btn) return;

      const burst = document.createElement("div");
      burst.className = "click-shards__burst";
      burst.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      layer.appendChild(burst);

      const count = 6;
      for (let i = 0; i < count; i++) {
        const arm = document.createElement("span");
        arm.className = "click-shards__arm";
        const angle = (360 / count) * i + (Math.random() * 24 - 12);
        const dist = 34 + Math.random() * 28;
        const rad = (angle * Math.PI) / 180;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 16 16");
        svg.style.width = "12px";
        svg.style.height = "12px";
        svg.style.color = i % 2 === 0 ? "#E8A24A" : "#FAF7EC";
        svg.innerHTML = '<polygon points="2,14 14,7 6,2" fill="currentColor" />';
        svg.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease";
        svg.style.transform = "translate(0, 0) scale(1)";
        svg.style.opacity = "1";

        arm.appendChild(svg);
        burst.appendChild(arm);

        window.requestAnimationFrame(() => {
          svg.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${angle.toFixed(0)}deg) scale(0.2)`;
          svg.style.opacity = "0";
        });
      }

      window.setTimeout(() => burst.remove(), 500);
    });
  }

  /* ------------------------------------------------------------------------
     13. FAQ CSS Grid Accordion
     ------------------------------------------------------------------------ */
  function initAccordion() {
    document.querySelectorAll("[data-accordion-css-init]").forEach((root) => {
      const toggles = root.querySelectorAll("[data-accordion-toggle]");
      toggles.forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".accordion-css__item");
          if (!item) return;
          const active = item.getAttribute("data-accordion-status") === "active";
          item.setAttribute("data-accordion-status", active ? "not-active" : "active");
          btn.setAttribute("aria-expanded", active ? "false" : "true");
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     14. Party / Bulk Box Order Form Handler
     ------------------------------------------------------------------------ */
  function initBulkForm() {
    const form = document.querySelector("[data-bulk-form]");
    if (!form) return;

    const status = form.querySelector("[data-form-status]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector('input[name="name"]').value.trim();
      const phone = form.querySelector('input[name="phone"]').value.trim();
      const section = form.querySelector('select[name="section"]').value;

      if (!name || !phone) {
        if (status) {
          status.textContent = "Please add your name and phone number so our Okhla counter can confirm.";
          status.style.backgroundColor = "#F3C6DD";
          status.classList.add("is-visible");
        }
        return;
      }

      if (status) {
        status.textContent = `Request received for ${name} (${section}). Our Okhla Head team will reach out on ${phone} during 1 PM – 11 PM hours.`;
        status.style.backgroundColor = "#E8A24A";
        status.classList.add("is-visible");
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     15. Opening Hours — Highlight Today's Day Automatically
     ------------------------------------------------------------------------ */
  function initOpeningHours() {
    const lists = document.querySelectorAll("[data-opening-hours]");
    if (!lists.length) return;

    const todayIndex = String(new Date().getDay()); // 0 = Sun, 1 = Mon, ... 6 = Sat
    lists.forEach((list) => {
      list.querySelectorAll("[data-day]").forEach((row) => {
        const isToday = row.getAttribute("data-day") === todayIndex;
        row.classList.toggle("is-today", isToday);
      });
    });
  }

  /* ------------------------------------------------------------------------
     16. Google Reviews Interactive Popup Modal
     ------------------------------------------------------------------------ */
  function initReviewPopups() {
    const cards = Array.from(document.querySelectorAll("[data-review-trigger]"));
    if (!cards.length) return;

    const modal = document.createElement("div");
    modal.className = "review-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "review-modal-title");
    modal.innerHTML = `
      <div class="review-modal__backdrop" data-review-close></div>
      <div class="review-modal__dialog">
        <button type="button" class="review-modal__close" data-review-close aria-label="Close review popup">&times;</button>
        <div class="review-modal__meta">
          <span class="review-modal__badge">Google Review &middot; Verified Local Guide</span>
          <span class="review-modal__stars" data-modal-stars aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        </div>
        <h3 id="review-modal-title" class="review-modal__dish" data-modal-dish></h3>
        <p class="review-modal__quote" data-modal-quote></p>
        <div class="review-modal__author-row">
          <div class="review-modal__author">
            <span data-modal-author></span>
            <span class="review-modal__date" data-modal-date></span>
          </div>
          <div class="review-modal__nav">
            <button type="button" class="review-modal__nav-btn" data-modal-prev aria-label="Previous review">&larr;</button>
            <button type="button" class="review-modal__nav-btn" data-modal-next aria-label="Next review">&rarr;</button>
          </div>
        </div>
        <a href="https://maps.app.goo.gl/LZtCoAkthEtonXuW7" target="_blank" rel="noopener noreferrer" class="review-modal__google-link">
          Read more on Google Maps &rarr;
        </a>
      </div>
    `;
    document.body.appendChild(modal);

    const dishEl = modal.querySelector("[data-modal-dish]");
    const starsEl = modal.querySelector("[data-modal-stars]");
    const quoteEl = modal.querySelector("[data-modal-quote]");
    const authorEl = modal.querySelector("[data-modal-author]");
    const dateEl = modal.querySelector("[data-modal-date]");
    const closeBtn = modal.querySelector(".review-modal__close");
    let currentIdx = 0;
    let lastFocused = null;

    const render = (index) => {
      currentIdx = (index + cards.length) % cards.length;
      const card = cards[currentIdx];
      dishEl.textContent = card.getAttribute("data-review-dish") || "Al Nihar Okhla Head";
      starsEl.textContent = card.getAttribute("data-review-stars") || "★★★★★";
      quoteEl.textContent = card.getAttribute("data-review-quote") || "";
      authorEl.textContent = card.getAttribute("data-review-author") || "";
      dateEl.textContent = card.getAttribute("data-review-date") || "Sourced from Google Reviews";
    };

    const open = (index) => {
      lastFocused = document.activeElement;
      render(index);
      modal.classList.add("is-open");
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      modal.classList.remove("is-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => open(idx));
    });

    modal.querySelectorAll("[data-review-close]").forEach((el) => {
      el.addEventListener("click", close);
    });

    const prevBtn = modal.querySelector("[data-modal-prev]");
    const nextBtn = modal.querySelector("[data-modal-next]");
    if (prevBtn) prevBtn.addEventListener("click", () => render(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => render(currentIdx + 1));

    window.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(currentIdx - 1);
      if (e.key === "ArrowRight") render(currentIdx + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Boot All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initHeroHeight();
    prepareTitleReveals();
    initReveals();
    initScrollDirection();
    initNavigation();
    initParallax();
    initStoreLocator();
    initFocusHover();
    initOverlapSlider();
    initMenuPageFilter();
    initMomentumHover();
    initClickShards();
    initAccordion();
    initBulkForm();
    initOpeningHours();
    initReviewPopups();
  });
})();
