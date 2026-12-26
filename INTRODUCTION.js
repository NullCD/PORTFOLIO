(() => {
  // HUD clock
  const clockEl = document.getElementById("hud-clock");
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = `TIME // ${now.toLocaleTimeString("en-PH", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })}`;
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();
    yearEl.textContent =
      currentYear > startYear ? `${startYear}–${currentYear}` : String(startYear);
  }

  // Spotlight hover on path cards
  document.querySelectorAll(".path-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });

  // Shift+Click to copy contact details
  const toastEl = document.querySelector(".copy-toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  };

  document.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", async (e) => {
      if (!e.shiftKey) return;
      e.preventDefault();
      const value = el.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast("Copy unavailable");
      }
    });
  });

  // --- Resume PDF modal (native PDF viewer controls only) ---
  const resumeModal = document.getElementById("resume-modal");
  const resumeFrame = document.getElementById("resume-frame");
  const resumeOpenBtns = document.querySelectorAll("[data-resume-open]");
  const resumeCloseBtn = document.querySelector("[data-resume-close]");
  let lastResumeTrigger = null;

  const openResumeModal = (src, trigger) => {
    if (!resumeModal) return;
    lastResumeTrigger = trigger || null;
    if (resumeFrame && src) {
      resumeFrame.src = src;
    }
    if (typeof resumeModal.showModal === "function") {
      resumeModal.showModal();
    } else {
      resumeModal.setAttribute("open", "");
    }
  };

  const closeResumeModal = () => {
    if (!resumeModal) return;
    if (typeof resumeModal.close === "function" && resumeModal.open) {
      resumeModal.close();
    } else {
      resumeModal.removeAttribute("open");
    }
    if (resumeFrame) resumeFrame.src = "";
    lastResumeTrigger?.focus?.();
  };

  resumeOpenBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      openResumeModal(
        btn.dataset.resumeSrc || "./documents/RESUME-IVERSON.pdf",
        btn
      );
    });
  });

  resumeCloseBtn?.addEventListener("click", closeResumeModal);
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });
  resumeModal?.addEventListener("cancel", () => {
    if (resumeFrame) resumeFrame.src = "";
    lastResumeTrigger?.focus?.();
  });

  // --- Zoomable + Pannable View-Only Document Modal (PSA, IQ, English Test) ---
  const docModal = document.getElementById("doc-modal");
  const docTitleEl = document.getElementById("doc-modal-title");
  const docImgEl = document.getElementById("doc-preview-img");
  const docStage = document.getElementById("doc-stage");
  const docZoomReadout = document.getElementById("doc-zoom-readout");
  const docOpenBtns = document.querySelectorAll("[data-doc-open]");
  const docCloseBtn = document.querySelector("[data-doc-close]");
  let lastDocTrigger = null;
  let docZoom = 1;
  let docPanX = 0;
  let docPanY = 0;
  let isDraggingDoc = false;
  let dragStartX = 0;
  let dragStartY = 0;

  const applyDocTransform = () => {
    if (docZoomReadout) {
      docZoomReadout.textContent = `${Math.round(docZoom * 100)}%`;
    }
    if (docImgEl) {
      docImgEl.style.transform = `translate(${docPanX}px, ${docPanY}px) scale(${docZoom})`;
    }
  };

  const setDocZoom = (nextZoom) => {
    docZoom = Math.min(3.5, Math.max(0.75, Number(nextZoom.toFixed(2))));
    if (docZoom <= 1) {
      docPanX = 0;
      docPanY = 0;
    }
    applyDocTransform();
  };

  const openDocModal = ({ src, title }, trigger) => {
    if (!docModal) return;
    lastDocTrigger = trigger || null;
    docZoom = 1;
    docPanX = 0;
    docPanY = 0;
    if (docTitleEl && title) docTitleEl.textContent = title;
    if (docImgEl) {
      docImgEl.alt = title ? `${title} preview` : "Document preview";
      if (src) docImgEl.src = src;
    }
    applyDocTransform();
    if (typeof docModal.showModal === "function") {
      docModal.showModal();
    } else {
      docModal.setAttribute("open", "");
    }
  };

  const closeDocModal = () => {
    if (!docModal) return;
    if (typeof docModal.close === "function" && docModal.open) {
      docModal.close();
    } else {
      docModal.removeAttribute("open");
    }
    if (docImgEl) docImgEl.src = "";
    lastDocTrigger?.focus?.();
  };

  docOpenBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      openDocModal(
        {
          src: btn.dataset.docSrc || "./documents/PSA Certificate.jpg",
          title: btn.dataset.docTitle || "Document (View Only)",
        },
        btn
      );
    });
  });

  document
    .querySelector("[data-doc-zoom-in]")
    ?.addEventListener("click", () => setDocZoom(docZoom + 0.25));
  document
    .querySelector("[data-doc-zoom-out]")
    ?.addEventListener("click", () => setDocZoom(docZoom - 0.25));
  document
    .querySelector("[data-doc-zoom-reset]")
    ?.addEventListener("click", () => setDocZoom(1));

  docStage?.addEventListener(
    "wheel",
    (e) => {
      if (!docModal?.open) return;
      e.preventDefault();
      setDocZoom(docZoom + (e.deltaY < 0 ? 0.15 : -0.15));
    },
    { passive: false }
  );

  docStage?.addEventListener("pointerdown", (e) => {
    if (docZoom <= 1) return;
    isDraggingDoc = true;
    dragStartX = e.clientX - docPanX;
    dragStartY = e.clientY - docPanY;
    docStage.classList.add("is-panning");
    docStage.setPointerCapture(e.pointerId);
  });

  docStage?.addEventListener("pointermove", (e) => {
    if (!isDraggingDoc) return;
    docPanX = e.clientX - dragStartX;
    docPanY = e.clientY - dragStartY;
    applyDocTransform();
  });

  const stopDocDrag = () => {
    isDraggingDoc = false;
    docStage?.classList.remove("is-panning");
  };

  docStage?.addEventListener("pointerup", stopDocDrag);
  docStage?.addEventListener("pointercancel", stopDocDrag);

  docCloseBtn?.addEventListener("click", closeDocModal);
  docModal?.addEventListener("click", (e) => {
    if (e.target === docModal) closeDocModal();
  });
  docModal?.addEventListener("cancel", () => {
    if (docImgEl) docImgEl.src = "";
    lastDocTrigger?.focus?.();
  });
  docModal?.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  // Number hotkeys (1 = Programmer, 2 = Outside)
  document.addEventListener("keydown", (e) => {
    if (resumeModal?.open || docModal?.open) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const target = document.querySelector(`.path-card[data-hotkey="${e.key}"]`);
    if (target instanceof HTMLAnchorElement) {
      target.classList.add("is-selected");
      window.location.assign(target.href);
    }
  });
})();
// ===== Book-opening intro (paste at the BOTTOM of INTRODUCTION.js) =====
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Plays once per tab. Add ?intro to the URL to replay it.
  try {
    const replay = new URLSearchParams(location.search).has("intro");
    if (!replay && sessionStorage.getItem("introSeen")) return;
    sessionStorage.setItem("introSeen", "1");
  } catch {
    // storage blocked: just play the intro
  }

  const root = document.documentElement;
  const main = document.querySelector("main");
  const intro = document.createElement("div");
  intro.className = "book-intro";

  const page = (n) =>
    `<div class="leaf page p${n}"><div class="face face-front"></div><div class="face face-back"></div></div>`;

  intro.innerHTML = `
    <div class="book" aria-hidden="true">
      <div class="book-base">Turn the page<br>and meet my work.</div>
      ${page(3)}${page(2)}${page(1)}
      <div class="leaf cover">
        <div class="face face-front">
          <strong>Iverson<br>Mendoza Longa</strong>
          <small>Portfolio</small>
        </div>
        <div class="face face-back"></div>
      </div>
    </div>
    <button type="button" class="book-skip">Skip intro</button>`;

  document.body.appendChild(intro);
  root.classList.add("book-lock");
  if (main) main.inert = true;

  let done = false;
  const timers = [];

  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    window.removeEventListener("keydown", onKey, true);
    intro.classList.add("is-leaving");
    root.classList.remove("book-lock");
    if (main) main.inert = false;
    setTimeout(() => intro.remove(), 700);
  };

  // Capture phase, so the 1 / 2 hotkeys don't fire behind the book
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    e.stopImmediatePropagation();
    if (["Escape", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      finish();
    }
  };
  window.addEventListener("keydown", onKey, true);
  intro.addEventListener("click", finish);

  timers.push(setTimeout(() => intro.classList.add("is-open"), 700));
  timers.push(setTimeout(finish, 3200));
})();
