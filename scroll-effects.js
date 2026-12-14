
/*
  MadCrewTH.Group
  Premium Scroll Reveal V2
  Smooth / Lightweight / iOS Friendly
*/

(function () {
  "use strict";

  if (window.MadCrewScrollReveal) return;

  const STYLE_ID = "mc-scroll-style";
  const CLASS_NAME = "mc-scroll-reveal";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let observer = null;
  let initialized = false;
  const observed = new Set();

  /* CSS */
  const css = `
    .mc-scroll-reveal {
      opacity: 1;
      transform: none;
    }

    .mc-scroll-reveal.mc-pending {
      opacity: 0;
      transform: translate3d(0,16px,0);
    }

    .mc-scroll-reveal.mc-ready {
      transition:
        opacity .65s cubic-bezier(.22,1,.36,1),
        transform .75s cubic-bezier(.22,1,.36,1);

      transition-delay: var(--mc-delay,0ms);
    }

    .mc-scroll-reveal.mc-ready.mc-visible {
      opacity: 1;
      transform: translate3d(0,0,0);
    }

    @media (prefers-reduced-motion: reduce) {
      .mc-scroll-reveal,
      .mc-scroll-reveal.mc-pending,
      .mc-scroll-reveal.mc-ready {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
    }
  `;

  function installStyle() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* SELECT ELEMENTS */
  const selectors = [
    ".hero .eyebrow",
    ".hero h1",
    ".hero .intro",
    ".hero .search",
    ".hero .chips button",
    "#calculator h2",
    "#calculator .sub",
    "#calculator .panel",
    "#areas h2",
    "#areas .sub",
    "#areas .panel",
    "#contact .panel",
    ".footer-brand",
    ".social-links",
    ".footer-bottom"
  ];

  function isVisibleNow(element) {
    const rect = element.getBoundingClientRect();

    return (
      rect.bottom > 0 &&
      rect.top < window.innerHeight
    );
  }

  function observeElement(element, index = 0) {
    if (!element || observed.has(element)) return;

    observed.add(element);

    const visible = isVisibleNow(element);

    element.classList.add(CLASS_NAME);

    // Avoid flashing elements already on screen.
    if (visible) {
      element.classList.add("mc-visible");
    } else {
      element.classList.add("mc-pending");
    }

    element.style.setProperty(
      "--mc-delay",
      `${Math.min(index % 4,3) * 55}ms`
    );

    element.classList.add("mc-ready");

    observer?.observe(element);
  }

  function init() {
    if (initialized) return;
    if (reduceMotion.matches) return;

    if (!("IntersectionObserver" in window)) return;

    initialized = true;
    installStyle();

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target;

        if (entry.isIntersecting) {
          element.classList.remove("mc-pending");
          element.classList.add("mc-visible");
        } else {
          const rect = entry.boundingClientRect;

          // Hide only when fully outside the viewport.
          if (
            rect.bottom <= 0 ||
            rect.top >= window.innerHeight
          ) {
            element.classList.remove("mc-visible");
            element.classList.add("mc-pending");
          }
        }
      });
    }, {
      threshold: 0,
      rootMargin: "0px 0px -12px 0px"
    });

    const elements = document.querySelectorAll(
      selectors.join(",")
    );

    elements.forEach((element, index) => {
      observeElement(element, index);
    });
  }

  /* DYNAMIC JOB CARDS */
  function refresh() {
    if (!initialized || !observer) return;

    const cards = document.querySelectorAll(
      "#jobs .job, #jobs .empty"
    );

    cards.forEach((card, index) => {
      observeElement(card, index);
    });

    // Clean references to removed job cards.
    observed.forEach(element => {
      if (!element.isConnected) {
        observer.unobserve(element);
        observed.delete(element);
      }
    });
  }

  function destroy() {
    observer?.disconnect();
    observer = null;

    observed.forEach(element => {
      element.classList.remove(
        CLASS_NAME,
        "mc-pending",
        "mc-ready",
        "mc-visible"
      );
      element.style.removeProperty("--mc-delay");
    });

    observed.clear();
    initialized = false;
  }

  window.MadCrewScrollReveal = {
    init,
    refresh,
    destroy
  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }

})();
