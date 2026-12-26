(() => {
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

  const yearEl = document.getElementById("year");
  if (yearEl) {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();
    yearEl.textContent =
      currentYear > startYear ? `${startYear}–${currentYear}` : String(startYear);
  }

  // Category filter buttons
  const filterBtns = Array.from(
    document.querySelectorAll(".filter-btn[data-filter]")
  );
  const cards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const filter = btn.dataset.filter || "all";
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Presentation deck logs for Outside Track cards
  const logs = {
    design: {
      title: "LOG // VISUAL GRAPHIC DESIGN NC III",
      slides: [
        {
          tag: "VOCATIONAL",
          title: "Visual Craft & Layout Discipline",
          summary:
            "Technical-vocational training at TESDA KPITTC (Guiguinto) focused on hierarchy, spacing, typography, and reusable assets.",
          points: [
            "Grid systems, contrast, and clean composition rules",
            "Export-ready assets tailored for web, print, and social",
            "Directly shapes HUD framing and UI polish in PORTFOLIO",
          ],
          flow: ["Brief", "Grid & Type", "Review", "Final Asset"],
        },
        {
          tag: "APPLICATION",
          title: "Bridging Design & Front-End",
          summary:
            "Treating visual design as a system rather than one-off decorations so interfaces stay readable under pressure.",
          points: [
            "Consistent token scales for spacing, borders, and accents",
            "Clear visual hierarchy for cards, modals, and status pills",
          ],
          flow: ["Tokens", "Component Mock", "CSS Build"],
        },
      ],
    },
    media: {
      title: "LOG // THE SENTRY & CAMPUS ORGS",
      slides: [
        {
          tag: "LEADERSHIP",
          title: "Editorial & Student Coordination",
          summary:
            "News Department Head experience at BPC alongside active participation in student orgs and campus operations.",
          points: [
            "Coordinated news documentation and report submissions",
            "Engaged in ISMS elections, shirt runs, and sports tryouts",
            "Assisted with campus scheduling testing (BPC Room Scheduler)",
          ],
          flow: ["Sources", "Verify", "Format", "Publish"],
        },
      ],
    },
    training: {
      title: "LOG // CYBERSECURITY FOUNDATION",
      slides: [
        {
          tag: "CREDENTIALS",
          title: "Introduction to Cybersecurity",
          summary:
            "Foundational security training via DICT Bulacan Provincial Office and Cisco Networking Academy.",
          points: [
            "Threat awareness, safe habits, and digital hygiene",
            "Verified certificate and digital badge earned",
            "Reinforces auth, privacy, and input validation in software builds",
          ],
          flow: ["Concepts", "Labs", "Assessment", "Badge"],
        },
      ],
    },
    ojt: {
      title: "LOG // OJT — ENCODER (DAR)",
      slides: [
        {
          tag: "GOVERNMENT OJT",
          title: "Department of Agrarian Reform — Cluster 4",
          summary:
            "On-the-Job Training focused on accurate data encoding and structured record management.",
          points: [
            "Encoded and checked official entries for accuracy",
            "Maintained organized digital and physical document logs",
            "Strengthened attention to detail under office workflows",
          ],
          flow: ["Receive Docs", "Encode", "Verify", "File"],
        },
      ],
    },
    immersion: {
      title: "LOG // WORK IMMERSION — HR ASSISTANT",
      slides: [
        {
          tag: "MUNICIPAL OFFICE",
          title: "Human Resources Office, Municipality of Calumpit",
          summary:
            "Assisted HR personnel with routine office documentation, filing, and administrative coordination.",
          points: [
            "Supported document sorting, routing, and clerical tasks",
            "Observed real-world local government office workflows",
            "Practiced professional communication and reliability",
          ],
          flow: ["Intake", "Organize", "Assist", "Archive"],
        },
      ],
    },
    shopee: {
      title: "LOG // BACKROOM STAFF — SORTER",
      slides: [
        {
          tag: "LOGISTICS",
          title: "Shopee Camalig Meycauayan",
          summary:
            "Hands-on backroom parcel sorting in a high-volume e-commerce hub.",
          points: [
            "Sorted incoming and outgoing parcels accurately by zone",
            "Kept pace with daily volume targets and team handoffs",
            "Built stamina, time management, and operational discipline",
          ],
          flow: ["Receive", "Scan & Sort", "Stage", "Dispatch"],
        },
      ],
    },
    carwash: {
      title: "LOG // CARWASH ATTENDANT",
      slides: [
        {
          tag: "SERVICE",
          title: "Camalig, Meycauayan",
          summary:
            "Frontline service role centered on thorough work, consistency, and customer satisfaction.",
          points: [
            "Handled exterior and interior cleaning routines carefully",
            "Managed turnaround time during busy hours",
            "Developed grit, practical customer service, and teamwork",
          ],
          flow: ["Prep", "Wash & Detail", "Inspect", "Handover"],
        },
      ],
    },
    sk: {
      title: "LOG // SK COUNCILOR — CIVIC LEAD",
      slides: [
        {
          tag: "PUBLIC SERVICE",
          title: "Stepping Up & Holding the Line",
          summary:
            "Took front-line ownership during periods of officer inactivity so youth programs, paperwork, and community communication didn't stall.",
          points: [
            "Prepared and handled official documentation independently",
            "Represented the council in public speaking and briefings",
            "Maintained accountability and follow-through despite roadblocks",
          ],
          flow: ["Briefs & Docs", "Align", "Speak", "Deliver"],
        },
        {
          tag: "TAKEAWAY",
          title: "Ownership Over Titles",
          summary:
            "Real leadership shows up when a team goes quiet—turning vague mandates into clear written records and confident delivery.",
          points: [
            "Clearer memos, agendas, and handoff notes",
            "Composure in front of residents, peers, and officials",
          ],
          flow: ["Gap Spotted", "Draft", "Present"],
        },
      ],
    },
  };

  // --- Deck Modal ---
  const modal = document.getElementById("outside-modal");
  const titleEl = document.getElementById("outside-modal-title");
  const counterEl = document.getElementById("outside-counter");
  const tagEl = document.getElementById("outside-tag");
  const stageEl = document.getElementById("outside-stage");
  const dotsEl = document.getElementById("outside-dots");
  const prevBtn = document.querySelector("[data-outside-prev]");
  const nextBtn = document.querySelector("[data-outside-next]");
  const closeBtn = document.querySelector("[data-outside-close]");

  let currentKey = "design";
  let slideIdx = 0;
  let lastTrigger = null;

  const getEntry = () => logs[currentKey] || logs.design;

  const render = () => {
    const entry = getEntry();
    const slide = entry.slides[slideIdx] || entry.slides[0];

    if (titleEl) titleEl.textContent = entry.title;
    if (counterEl) {
      counterEl.textContent = `SLIDE ${slideIdx + 1} / ${entry.slides.length}`;
    }
    if (tagEl) tagEl.textContent = slide.tag;

    if (stageEl) {
      stageEl.innerHTML = "";
      const wrap = document.createElement("div");
      wrap.className = "deck-slide";

      const h3 = document.createElement("h3");
      h3.textContent = slide.title;

      const p = document.createElement("p");
      p.textContent = slide.summary;

      const ul = document.createElement("ul");
      ul.className = "deck-points";
      slide.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ul.appendChild(li);
      });

      const flow = document.createElement("div");
      flow.className = "deck-flow";
      slide.flow.forEach((step, i) => {
        const node = document.createElement("span");
        node.className = "deck-node";
        node.textContent = step;
        flow.appendChild(node);

        if (i < slide.flow.length - 1) {
          const arrow = document.createElement("span");
          arrow.className = "deck-arrow";
          arrow.textContent = "→";
          flow.appendChild(arrow);
        }
      });

      wrap.append(h3, p, ul, flow);
      stageEl.appendChild(wrap);
    }

    if (dotsEl) {
      dotsEl.innerHTML = "";
      entry.slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `deck-dot${i === slideIdx ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => {
          slideIdx = i;
          render();
        });
        dotsEl.appendChild(dot);
      });
    }

    if (prevBtn) prevBtn.disabled = slideIdx === 0;
    if (nextBtn) nextBtn.disabled = slideIdx >= entry.slides.length - 1;
  };

  document.querySelectorAll("[data-outside-deck]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      currentKey = btn.dataset.outsideDeck || "design";
      slideIdx = 0;
      render();
      if (typeof modal?.showModal === "function") {
        modal.showModal();
      } else {
        modal?.setAttribute("open", "");
      }
    });
  });

  const stepSlide = (delta) => {
    const total = getEntry().slides.length;
    const next = slideIdx + delta;
    if (next >= 0 && next < total) {
      slideIdx = next;
      render();
    }
  };

  prevBtn?.addEventListener("click", () => stepSlide(-1));
  nextBtn?.addEventListener("click", () => stepSlide(1));

  const closeModal = () => {
    if (typeof modal?.close === "function" && modal.open) {
      modal.close();
    } else {
      modal?.removeAttribute("open");
    }
    lastTrigger?.focus?.();
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // --- View-only Zoomable + Pannable Certificate Modal ---
  const certModal = document.getElementById("cert-modal");
  const certTitleEl = document.getElementById("cert-modal-title");
  const certImgEl = document.getElementById("cert-preview-img");
  const certStage = document.getElementById("cert-stage");
  const certZoomReadout = document.getElementById("cert-zoom-readout");
  const certCloseBtn = document.querySelector("[data-cert-close]");

  let lastCertTrigger = null;
  let certZoom = 1;
  let certPanX = 0;
  let certPanY = 0;
  let isDraggingCert = false;
  let certDragStartX = 0;
  let certDragStartY = 0;

  const applyCertTransform = () => {
    if (certZoomReadout) {
      certZoomReadout.textContent = `${Math.round(certZoom * 100)}%`;
    }
    if (certImgEl) {
      certImgEl.style.transform = `translate(${certPanX}px, ${certPanY}px) scale(${certZoom})`;
    }
  };

  const setCertZoom = (nextZoom) => {
    certZoom = Math.min(3.5, Math.max(0.75, Number(nextZoom.toFixed(2))));
    if (certZoom <= 1) {
      certPanX = 0;
      certPanY = 0;
    }
    applyCertTransform();
  };

  const openCertModal = ({ src, title }, trigger) => {
    if (!certModal) return;
    lastCertTrigger = trigger || null;
    certZoom = 1;
    certPanX = 0;
    certPanY = 0;
    if (certTitleEl && title) certTitleEl.textContent = title;
    if (certImgEl && src) certImgEl.src = src;
    applyCertTransform();
    if (typeof certModal.showModal === "function") {
      certModal.showModal();
    } else {
      certModal.setAttribute("open", "");
    }
  };

  const closeCertModal = () => {
    if (!certModal) return;
    if (typeof certModal.close === "function" && certModal.open) {
      certModal.close();
    } else {
      certModal.removeAttribute("open");
    }
    if (certImgEl) certImgEl.src = "";
    lastCertTrigger?.focus?.();
  };

  document.querySelectorAll("[data-cert-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCertModal(
        {
          src: btn.dataset.certSrc || "",
          title: btn.dataset.certTitle || "CERTIFICATE // VIEW ONLY",
        },
        btn
      );
    });
  });

  document
    .querySelector("[data-cert-zoom-in]")
    ?.addEventListener("click", () => setCertZoom(certZoom + 0.25));
  document
    .querySelector("[data-cert-zoom-out]")
    ?.addEventListener("click", () => setCertZoom(certZoom - 0.25));
  document
    .querySelector("[data-cert-zoom-reset]")
    ?.addEventListener("click", () => setCertZoom(1));

  certStage?.addEventListener(
    "wheel",
    (e) => {
      if (!certModal?.open) return;
      e.preventDefault();
      setCertZoom(certZoom + (e.deltaY < 0 ? 0.15 : -0.15));
    },
    { passive: false }
  );

  certStage?.addEventListener("pointerdown", (e) => {
    if (certZoom <= 1) return;
    isDraggingCert = true;
    certDragStartX = e.clientX - certPanX;
    certDragStartY = e.clientY - certPanY;
    certStage.classList.add("is-panning");
    certStage.setPointerCapture(e.pointerId);
  });

  certStage?.addEventListener("pointermove", (e) => {
    if (!isDraggingCert) return;
    certPanX = e.clientX - certDragStartX;
    certPanY = e.clientY - certDragStartY;
    applyCertTransform();
  });

  const stopCertDrag = () => {
    isDraggingCert = false;
    certStage?.classList.remove("is-panning");
  };

  certStage?.addEventListener("pointerup", stopCertDrag);
  certStage?.addEventListener("pointercancel", stopCertDrag);

  certCloseBtn?.addEventListener("click", closeCertModal);
  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
  certModal?.addEventListener("cancel", () => {
    if (certImgEl) certImgEl.src = "";
    lastCertTrigger?.focus?.();
  });
  certModal?.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  document.addEventListener("keydown", (e) => {
    if (modal?.open) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepSlide(1);
      }
      return;
    }

    if (certModal?.open) return;

    if (e.key === "Escape") {
      window.location.assign("../INTRODUCTION.html");
    }
  });
})();
