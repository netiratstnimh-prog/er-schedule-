
/*
  MadCrewTH.Group
  Smart Loading System V1
  Liquid Glass UI
*/

(function () {
  "use strict";

  if (window.MadCrewLoading) return;

  const STYLE_ID = "madcrew-loading-style";
  const OVERLAY_ID = "mc-loading";

  /* =========================
     CSS
  ========================= */

  const css = `
    #mc-loading {
      position: fixed;
      inset: 0;
      z-index: 2147483647;

      display: flex;
      align-items: center;
      justify-content: center;

      padding: 20px;

      background: rgba(237,247,248,.82);

      -webkit-backdrop-filter:
        blur(24px) saturate(160%);

      backdrop-filter:
        blur(24px) saturate(160%);

      opacity: 0;
      visibility: hidden;

      transition:
        opacity .25s ease,
        visibility .25s ease;

      font-family:
        "Noto Sans Thai",
        sans-serif;
    }

    #mc-loading.active {
      opacity: 1;
      visibility: visible;
    }

    .mc-loading-box {
      width: min(100%, 340px);
      padding: 36px 24px;

      text-align: center;

      border: 1px solid
        rgba(255,255,255,.85);

      border-radius: 28px;

      background:
        rgba(255,255,255,.42);

      box-shadow:
        0 20px 60px
        rgba(16,43,64,.10),
        inset 0 1px 2px
        rgba(255,255,255,.95);
    }

    /* LOGO */

    .mc-loading-logo {
      width: 94px;
      height: 94px;

      margin: 0 auto 22px;

      display: grid;
      place-items: center;

      border-radius: 28px;

      background:
        linear-gradient(
          145deg,
          #0b9492,
          #09647b
        );

      box-shadow:
        0 14px 35px
        rgba(8,126,131,.22),
        inset 0 1px 2px
        rgba(255,255,255,.35);

      animation:
        mc-logo-step 2.4s
        ease-in-out infinite;
    }

    .mc-loading-logo span {
      color: white;

      font-family:
        Arial,
        sans-serif;

      font-size: 64px;
      font-weight: 700;

      line-height: 1;
    }

    /* STEP ROTATION */

    @keyframes mc-logo-step {
      0%, 15% {
        transform: rotate(0deg);
      }

      25%, 40% {
        transform: rotate(45deg);
      }

      50%, 65% {
        transform: rotate(90deg);
      }

      75%, 90% {
        transform: rotate(135deg);
      }

      100% {
        transform: rotate(180deg);
      }
    }

    /* BRAND */

    .mc-loading-brand {
      margin: 0 0 10px;

      color: #102b40;

      font-family:
        "Plus Jakarta Sans",
        sans-serif;

      font-size: 20px;
      font-weight: 800;

      letter-spacing: -.5px;
    }

    .mc-loading-brand span {
      color: #087e83;
    }

    /* MESSAGE */

    .mc-loading-message {
      margin: 0 0 18px;

      color: #526c7a;

      font-size: 13px;
      line-height: 1.8;

      overflow-wrap: anywhere;
    }

    /* SPINNER */

    .mc-loading-spinner {
      width: 24px;
      height: 24px;

      margin: 0 auto;

      border: 3px solid #d4eae9;
      border-top-color: #087e83;

      border-radius: 50%;

      animation:
        mc-spinner .8s
        linear infinite;
    }

    @keyframes mc-spinner {
      to {
        transform: rotate(360deg);
      }
    }

    /* FOOTER */

    .mc-loading-footer {
      margin-top: 18px;

      color: #8a9eaa;

      font-size: 10px;
      letter-spacing: .3px;
    }

    /* MOBILE */

    @media (max-width: 540px) {
      .mc-loading-box {
        padding: 30px 20px;
        border-radius: 24px;
      }

      .mc-loading-logo {
        width: 82px;
        height: 82px;
        border-radius: 24px;
      }

      .mc-loading-logo span {
        font-size: 56px;
      }

      .mc-loading-brand {
        font-size: 18px;
      }
    }

    /* ACCESSIBILITY */

    @media (
      prefers-reduced-motion: reduce
    ) {
      .mc-loading-logo,
      .mc-loading-spinner {
        animation: none;
      }

      #mc-loading {
        transition: none;
      }
    }

    @supports not (
      (backdrop-filter: blur(1px)) or
      (-webkit-backdrop-filter: blur(1px))
    ) {
      #mc-loading {
        background: rgba(237,247,248,.97);
      }
    }
  `;

  /* =========================
     INSTALL CSS
  ========================= */

  function installStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;
    style.textContent = css;

    document.head.appendChild(style);
  }

  /* =========================
     CREATE LOADING UI
  ========================= */

  function createLoading() {
    installStyle();

    let overlay =
      document.getElementById(OVERLAY_ID);

    if (overlay) return overlay;

    if (!document.body) return null;

    overlay = document.createElement("div");

    overlay.id = OVERLAY_ID;

    overlay.setAttribute(
      "role",
      "status"
    );

    overlay.setAttribute(
      "aria-live",
      "polite"
    );

    overlay.setAttribute(
      "aria-hidden",
      "true"
    );

    overlay.setAttribute(
      "aria-label",
      "กำลังโหลดข้อมูล"
    );

    overlay.innerHTML = `
      <div class="mc-loading-box">

        <div class="mc-loading-logo"
             aria-hidden="true">
          <span>+</span>
        </div>

        <div class="mc-loading-brand">
          MadCrew<span>TH.Group</span>
        </div>

        <p
          class="mc-loading-message"
          id="mc-loading-message">
          กรุณารอสักครู่...
        </p>

        <div
          class="mc-loading-spinner"
          aria-hidden="true">
        </div>

        <div class="mc-loading-footer">
          HEALTHCARE CAREERS THAILAND
        </div>

      </div>
    `;

    document.body.appendChild(overlay);

    return overlay;
  }

  /* =========================
     SHOW
  ========================= */

  function show(
    message = "กรุณารอสักครู่..."
  ) {
    const overlay = createLoading();

    if (!overlay) return;

    const messageElement =
      document.getElementById(
        "mc-loading-message"
      );

    if (messageElement) {
      messageElement.textContent =
        String(message);
    }

    overlay.classList.add("active");

    overlay.setAttribute(
      "aria-hidden",
      "false"
    );

    overlay.setAttribute(
      "aria-label",
      String(message)
    );
  }

  /* =========================
     HIDE
  ========================= */

  function hide() {
    const overlay =
      document.getElementById(OVERLAY_ID);

    if (!overlay) return;

    overlay.classList.remove("active");

    overlay.setAttribute(
      "aria-hidden",
      "true"
    );
  }

  /* =========================
     PUBLIC API
  ========================= */

  window.MadCrewLoading = {
    show,
    hide
  };

  /* =========================
     INITIALIZE
  ========================= */

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      createLoading,
      { once: true }
    );
  } else {
    createLoading();
  }

})();
