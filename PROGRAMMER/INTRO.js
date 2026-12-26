(() => {
  // 1. Live HUD clock
  const clockEl = document.getElementById("hud-clock");
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const time = now.toLocaleTimeString("en-PH", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    clockEl.textContent = `TIME // ${time}`;
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  // 2. Keep copyright year current
  const yearEl = document.getElementById("year");
  if (yearEl) {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();
    yearEl.textContent =
      currentYear > startYear ? `${startYear}–${currentYear}` : String(startYear);
  }

  // 3. Filter project cards
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  const applyFilter = (filter) => {
    cards.forEach((card) => {
      if (!card.dataset.category) return;
      const category = card.dataset.category;
      const show = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !show);
    });
  };

  filterButtons.forEach((btn) => {
    if (!btn.dataset.filter) return;
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        if (b.dataset.filter) b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      applyFilter(btn.dataset.filter || "all");
    });
  });

  // 4. Project source / notes modal (<dialog>)
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("project-modal-title");
  const modalBody = document.getElementById("project-modal-body");
  const downloadLink = document.getElementById("project-download-link");
  const closeBtn = document.querySelector("[data-project-close]");

  const fallbackSources = {
    kiosk: `#include <stdio.h>

int main(void) {
    double balance = 1000.00, savings = 500.00, cart = 0.00;
    // Menu loop: deposit -> transfer to/from savings -> add store items -> checkout balance
    printf("Balance: %.2f | Savings: %.2f | Cart: %.2f\\n", balance, savings, cart);
    return 0;
}`,
    scrabble: `#include <iostream>
#include <string>
#include <vector>

int main() {
    const int MAX_LEVEL = 10;
    int life = 3, points = 0;
    char board[6][6] = { /* 6x6 stage letter matrix */ };
    // Level 1..10 loop: validate tiles -> damage = word.length() -> defeat enemy
    std::cout << "Life: " << life << " | Points: " << points << "\\n";
    return 0;
}`,
  };

  const projectDetails = {
    kiosk: {
      title: "1st-year.c // Console Banking & Store Kiosk",
      summary:
        "My first program from 1st-year BSIS studies—a menu-driven C console app modeling a kiosk account with a main balance, a savings bucket, and balance-backed checkout for store items.",
      sourceUrl: "../documents/1st-year.c",
      downloadName: "1st-year.c",
    },
    scrabble: {
      title: "2nd-year.cpp // 6x6 Word Scrabble RPG",
      summary:
        "2nd-year C++ final project with linear progression from Level 1 to Level 10. Each stage has an enemy and a 6x6 letter board; word length determines attack damage.",
      sourceUrl: "../documents/2nd-year.cpp",
      downloadName: "2nd-year.cpp",
    },
  };

  document.querySelectorAll("[data-project-open]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!modal || !modalTitle || !modalBody) return;
      const key = btn.dataset.projectOpen || "";
      const info = projectDetails[key];
      if (!info) return;

      modalTitle.textContent = info.title;
      if (downloadLink) {
        downloadLink.href = info.sourceUrl;
        downloadLink.setAttribute("download", info.downloadName);
      }

      modalBody.innerHTML = "";
      const p = document.createElement("p");
      p.textContent = info.summary;

      const pre = document.createElement("pre");
      pre.textContent = `Loading ${info.downloadName}...`;

      modalBody.append(p, pre);

      if (typeof modal.showModal === "function") {
        modal.showModal();
      }

      try {
        const res = await fetch(info.sourceUrl, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        pre.textContent = await res.text();
      } catch {
        pre.textContent = fallbackSources[key] || "// Source unavailable.";
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  // 5. Interactive Console Kiosk Simulator (mirrors documents/1st-year.c)
  const kioskModal = document.getElementById("kiosk-modal");
  const openKioskBtn = document.querySelector("[data-kiosk-open]");
  const closeKioskBtn = document.querySelector("[data-kiosk-close]");
  const balanceEl = document.getElementById("kiosk-balance");
  const savingsEl = document.getElementById("kiosk-savings");
  const cartEl = document.getElementById("kiosk-cart");
  const amountInput = document.getElementById("kiosk-amount");
  const consoleEl = document.getElementById("kiosk-console");

  const kioskState = {
    balance: 1000,
    savings: 500,
    cart: 0,
    items: [],
  };

  const formatPhp = (value) =>
    `₱${value.toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const logKiosk = (line) => {
    if (!consoleEl) return;
    const stamp = new Date().toLocaleTimeString("en-PH", { hour12: false });
    consoleEl.textContent += `[${stamp}] ${line}\n`;
    consoleEl.scrollTop = consoleEl.scrollHeight;
  };

  const renderKiosk = () => {
    if (balanceEl) balanceEl.textContent = formatPhp(kioskState.balance);
    if (savingsEl) savingsEl.textContent = formatPhp(kioskState.savings);
    if (cartEl) cartEl.textContent = formatPhp(kioskState.cart);
  };

  const resetKiosk = () => {
    kioskState.balance = 1000;
    kioskState.savings = 500;
    kioskState.cart = 0;
    kioskState.items = [];
    if (consoleEl) consoleEl.textContent = "";
    renderKiosk();
    logKiosk("BOOT // Kiosk initialized (Balance ₱1,000.00, Savings ₱500.00).");
  };

  if (openKioskBtn && kioskModal) {
    openKioskBtn.addEventListener("click", () => {
      if (!consoleEl?.textContent) resetKiosk();
      if (typeof kioskModal.showModal === "function") {
        kioskModal.showModal();
      }
    });
  }

  if (closeKioskBtn && kioskModal) {
    closeKioskBtn.addEventListener("click", () => kioskModal.close());
    kioskModal.addEventListener("click", (e) => {
      if (e.target === kioskModal) kioskModal.close();
    });
  }

  document.querySelectorAll("[data-store-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.storeItem || "Item";
      const price = Number(btn.dataset.price || 0);
      kioskState.cart += price;
      kioskState.items.push(name);
      renderKiosk();
      logKiosk(`STORE // Added ${name} (${formatPhp(price)}) to cart.`);
    });
  });

  document.querySelectorAll("[data-kiosk-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.kioskAction;
      const amt = Number(amountInput?.value || 0);

      if (action === "reset") {
        resetKiosk();
        return;
      }

      if (action === "checkout") {
        if (kioskState.cart <= 0) {
          logKiosk("WARN // Cart is empty.");
          return;
        }
        if (kioskState.balance < kioskState.cart) {
          logKiosk(
            `ERR  // Insufficient balance (${formatPhp(kioskState.balance)}) for ${formatPhp(kioskState.cart)} cart.`
          );
          return;
        }
        kioskState.balance -= kioskState.cart;
        logKiosk(
          `PAID // Checked out [${kioskState.items.join(", ")}] for ${formatPhp(kioskState.cart)} from balance.`
        );
        kioskState.cart = 0;
        kioskState.items = [];
        renderKiosk();
        return;
      }

      if (!Number.isFinite(amt) || amt <= 0) {
        logKiosk("WARN // Enter an amount greater than 0.");
        return;
      }

      if (action === "deposit") {
        kioskState.balance += amt;
        logKiosk(`BANK // Deposited ${formatPhp(amt)} into account balance.`);
      } else if (action === "to-savings") {
        if (kioskState.balance < amt) {
          logKiosk("ERR  // Insufficient account balance for transfer.");
          return;
        }
        kioskState.balance -= amt;
        kioskState.savings += amt;
        logKiosk(`SAVE // Transferred ${formatPhp(amt)} -> Savings.`);
      } else if (action === "from-savings") {
        if (kioskState.savings < amt) {
          logKiosk("ERR  // Insufficient savings balance.");
          return;
        }
        kioskState.savings -= amt;
        kioskState.balance += amt;
        logKiosk(`SAVE // Pulled ${formatPhp(amt)} -> Account Balance.`);
      }
      renderKiosk();
    });
  });

  // 6. Interactive 6x6 Word Scrabble RPG Simulator (mirrors 2nd-year.cpp)
  const scrabbleModal = document.getElementById("scrabble-modal");
  const openScrabbleBtn = document.querySelector("[data-scrabble-open]");
  const closeScrabbleBtn = document.querySelector("[data-scrabble-close]");
  const scrLevelEl = document.getElementById("scr-level");
  const scrEnemyHpEl = document.getElementById("scr-enemy-hp");
  const scrLifeEl = document.getElementById("scr-life");
  const scrPointsEl = document.getElementById("scr-points");
  const scrGridEl = document.getElementById("scr-grid");
  const scrWordInput = document.getElementById("scr-word");
  const scrConsoleEl = document.getElementById("scr-console");

  const MAX_LEVEL = 10;
  const stageBoards = [
    ["C", "O", "D", "E", "A", "T"],
    ["S", "T", "A", "R", "E", "N"],
    ["L", "O", "G", "I", "C", "S"],
    ["B", "Y", "T", "E", "S", "A"],
    ["A", "R", "R", "A", "Y", "S"],
    ["P", "O", "I", "N", "T", "R"],
    ["L", "O", "O", "P", "S", "E"],
    ["G", "R", "A", "P", "H", "S"],
    ["S", "T", "A", "C", "K", "E"],
    ["F", "I", "N", "A", "L", "S"],
  ];

  const scrState = {
    level: 1,
    enemyHp: 10,
    life: 3,
    points: 0,
    gameOver: false,
    victory: false,
  };

  const logScrabble = (line) => {
    if (!scrConsoleEl) return;
    const stamp = new Date().toLocaleTimeString("en-PH", { hour12: false });
    scrConsoleEl.textContent += `[${stamp}] ${line}\n`;
    scrConsoleEl.scrollTop = scrConsoleEl.scrollHeight;
  };

  const build6x6Grid = (level) => {
    const base = stageBoards[(level - 1) % stageBoards.length];
    const rows = [];
    for (let r = 0; r < 6; r++) {
      const cells = [];
      for (let c = 0; c < 6; c++) {
        const idx = (r * 2 + c + level) % base.length;
        cells.push(base[idx]);
      }
      rows.push(`| ${cells.join(" | ")} |`);
    }
    return rows;
  };

  const getBoardPool = (level) => {
    const rows = build6x6Grid(level);
    const pool = new Map();
    rows.forEach((row) => {
      row
        .replace(/[|\s]/g, "")
        .split("")
        .forEach((ch) => {
          pool.set(ch, (pool.get(ch) || 0) + 1);
        });
    });
    return { rows, pool };
  };

  const renderScrabble = () => {
    const { rows } = getBoardPool(scrState.level);
    if (scrLevelEl) scrLevelEl.textContent = `${scrState.level} / ${MAX_LEVEL}`;
    if (scrEnemyHpEl) scrEnemyHpEl.textContent = String(Math.max(0, scrState.enemyHp));
    if (scrLifeEl) scrLifeEl.textContent = String(Math.max(0, scrState.life));
    if (scrPointsEl) scrPointsEl.textContent = String(scrState.points);
    if (scrGridEl) scrGridEl.textContent = rows.join("\n");
  };

  const resetScrabble = () => {
    scrState.level = 1;
    scrState.enemyHp = 10;
    scrState.life = 3;
    scrState.points = 0;
    scrState.gameOver = false;
    scrState.victory = false;
    if (scrConsoleEl) scrConsoleEl.textContent = "";
    if (scrWordInput) scrWordInput.value = "";
    renderScrabble();
    logScrabble("STAGE 1 // Enemy HP: 10. Form a word from the 6x6 grid to attack.");
  };

  const canBuildFromPool = (word, pool) => {
    const temp = new Map(pool);
    for (const ch of word) {
      const count = temp.get(ch) || 0;
      if (count <= 0) return false;
      temp.set(ch, count - 1);
    }
    return true;
  };

  const handleScrabbleAttack = () => {
    if (scrState.gameOver || scrState.victory) {
      logScrabble("INFO // Run finished. Click Restart to play again.");
      return;
    }

    const raw = (scrWordInput?.value || "").trim().toUpperCase();
    const word = raw.replace(/[^A-Z]/g, "");

    if (word.length < 2) {
      logScrabble("WARN // Enter a word with at least 2 letters.");
      return;
    }

    const { pool } = getBoardPool(scrState.level);
    if (!canBuildFromPool(word, pool)) {
      scrState.life -= 1;
      logScrabble(
        `MISS // "${word}" uses letters not available on the 6x6 board. Life -1.`
      );
      if (scrState.life <= 0) {
        scrState.gameOver = true;
        logScrabble(`DEFEAT // Out of lives at Level ${scrState.level}.`);
      }
      renderScrabble();
      return;
    }

    const damage = word.length;
    scrState.enemyHp -= damage;
    scrState.points += damage * 10;
    logScrabble(
      `HIT  // "${word}" (${damage} letters) dealt ${damage} DMG! Points +${damage * 10}.`
    );

    if (scrState.enemyHp <= 0) {
      logScrabble(`CLEAR // Level ${scrState.level} enemy defeated!`);
      if (scrState.level >= MAX_LEVEL) {
        scrState.victory = true;
        logScrabble(
          `VICTORY // Cleared all 10 levels! Final Points: ${scrState.points}.`
        );
      } else {
        scrState.level += 1;
        scrState.enemyHp = 8 + scrState.level * 2;
        logScrabble(
          `STAGE ${scrState.level} // New enemy spawned with ${scrState.enemyHp} HP.`
        );
      }
    }

    if (scrWordInput) scrWordInput.value = "";
    renderScrabble();
  };

  if (openScrabbleBtn && scrabbleModal) {
    openScrabbleBtn.addEventListener("click", () => {
      if (!scrConsoleEl?.textContent) resetScrabble();
      if (typeof scrabbleModal.showModal === "function") {
        scrabbleModal.showModal();
      }
    });
  }

  if (closeScrabbleBtn && scrabbleModal) {
    closeScrabbleBtn.addEventListener("click", () => scrabbleModal.close());
    scrabbleModal.addEventListener("click", (e) => {
      if (e.target === scrabbleModal) scrabbleModal.close();
    });
  }

  document.querySelectorAll("[data-scr-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.scrAction;
      if (action === "attack") handleScrabbleAttack();
      if (action === "reset") resetScrabble();
    });
  });

  scrWordInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleScrabbleAttack();
    }
  });

  // 7. Shared HTML Presentation Deck Modal (Attendance Catch & FuturePath)
  const deckModal = document.getElementById("attendance-modal");
  const deckModalTitle = document.getElementById("attendance-modal-title");
  const openAttendanceBtn = document.querySelector("[data-attendance-open]");
  const openFuturePathBtn = document.querySelector("[data-futurepath-open]");
  const closeDeckBtn = document.querySelector("[data-attendance-close]");
  const deckCounterEl = document.getElementById("deck-counter");
  const deckTagEl = document.getElementById("deck-tag");
  const deckStageEl = document.getElementById("deck-stage");
  const deckDotsEl = document.getElementById("deck-dots");
  const deckPrevBtn = document.querySelector("[data-deck-prev]");
  const deckNextBtn = document.querySelector("[data-deck-next]");

  const decks = {
    attendance: {
      title: "DECK // ATTENDANCE CATCH (3RD YEAR • C#)",
      slides: [
        {
          tag: "OVERVIEW",
          title: "Attendance Catch — 3rd-Year C# System",
          summary:
            "A C# attendance verification system built around our 3rd-year Microsoft Access database coursework, pairing identity checks with photo capture.",
          points: [
            "Built in C# to record attendance tied to a verified user ID",
            "Captures a live camera snapshot of who actually logged in",
            "Stores attendance logs and photo evidence in Microsoft Access",
          ],
          flow: ["C# UI", "ID + Pass / QR", "Camera Snap", "MS Access"],
        },
        {
          tag: "CORE FLOW",
          title: "Manual ID & Password Check-In",
          summary:
            "The baseline C# workflow enters an ID and password to authenticate the student or staff member before logging the timestamp.",
          points: [
            "Validates credentials against the Access user table",
            "Triggers camera capture immediately upon submission",
            "Prevents unverified buddy-punching with visual proof",
          ],
          flow: ["Enter ID & Pass", "Verify Account", "Snap Photo", "Save Log"],
        },
        {
          tag: "QR UPGRADE",
          title: "Faster QR Scan — Manual Fallback Intact",
          summary:
            "Eventually we added QR scanning encoded with the ID and password payload to speed up check-ins without removing manual entry.",
          points: [
            "Scans QR code to prefill/submit ID and password faster",
            "Still triggers the same camera snapshot on every log",
            "Manual ID + password input remains accessible for damaged codes or cameras",
          ],
          flow: ["Scan QR Payload", "Auto Camera Snap", "MS Access Record"],
        },
        {
          tag: "DATABASE",
          title: "C# + Microsoft Access Schema Design",
          summary:
            "Connected via C# database access layers to relational Access tables so audit trails and captured photos stay linked to each check-in.",
          points: [
            "Users table: UserID, PasswordHash/Credentials, Role",
            "AttendanceLogs table: LogID, UserID, Timestamp, AuthMethod (QR / Manual)",
            "Photo attachment/path field linking each check-in to the captured image",
          ],
          flow: ["C# (OleDb)", "──>", "Users / Logs (.accdb/.mdb)"],
        },
        {
          tag: "TAKEAWAYS",
          title: "What This Project Proved",
          summary:
            "Bridged C# desktop development and database fundamentals with practical UX trade-offs—speed via QR without sacrificing accountability.",
          points: [
            "UX speed improvements should preserve a reliable manual fallback",
            "Visual verification adds real accountability to simple logs",
            "Database design matters as much as the entry screen",
          ],
          flow: ["Speed (QR)", "+", "Proof (Camera)", "=", "Trust"],
        },
      ],
    },
    futurepath: {
      title: "DECK // FUTUREPATH (4TH YEAR • PHP CAPSTONE)",
      slides: [
        {
          tag: "CAPSTONE // WIP",
          title: "FuturePath — AI Career Decision Support",
          summary:
            "An in-progress 4th-year PHP capstone system designed for academic guidance and counseling at Bulacan Polytechnic College (BPC).",
          points: [
            "Supports degree and career path recommendations for students",
            "Built around PHP web workflows with structured evaluation metrics",
            "Currently under active development and testing",
          ],
          flow: ["Student Profile", "PHP Engine", "Guidance Output"],
        },
        {
          tag: "COUNSELING",
          title: "Guidance, Scheduling & Follow-Up",
          summary:
            "Combines AI-assisted counseling first aid with practical counselor workflows so student support doesn't drop after a single session.",
          points: [
            "Appointment scheduling and session management",
            "Counseling documentation and structured follow-up tracking",
            "Retention support for at-risk or undecided students",
          ],
          flow: ["Intake", "Booking", "Notes", "Retention Loop"],
        },
        {
          tag: "EVALUATION",
          title: "Functionality & System Quality Metrics",
          summary:
            "Guided by pre- and post-implementation Likert-scale evaluations across reliability, usability, privacy, and satisfaction.",
          points: [
            "Usability, efficiency, and system reliability benchmarks",
            "Security and privacy safeguards for counseling records",
            "Institutional permission and BPC student feedback loops",
          ],
          flow: ["Pre-Survey", "Pilot Run", "Post-Survey", "Refinement"],
        },
      ],
    },
  };

  let activeDeckKey = "attendance";
  let activeSlide = 0;

  const renderDeck = () => {
    const deck = decks[activeDeckKey] || decks.attendance;
    const slides = deck.slides;
    if (!deckStageEl) return;

    const slide = slides[activeSlide] || slides[0];
    if (deckModalTitle) deckModalTitle.textContent = deck.title;
    if (deckCounterEl) {
      deckCounterEl.textContent = `SLIDE ${activeSlide + 1} / ${slides.length}`;
    }
    if (deckTagEl) deckTagEl.textContent = slide.tag;

    deckStageEl.innerHTML = "";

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
    slide.flow.forEach((step, idx) => {
      const node = document.createElement("span");
      node.className = "deck-node";
      node.textContent = step;
      flow.appendChild(node);
      if (idx < slide.flow.length - 1) {
        const arrow = document.createElement("span");
        arrow.className = "deck-arrow";
        arrow.textContent = "→";
        flow.appendChild(arrow);
      }
    });

    wrap.append(h3, p, ul, flow);
    deckStageEl.appendChild(wrap);

    if (deckDotsEl) {
      deckDotsEl.innerHTML = "";
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `deck-dot${idx === activeSlide ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
        dot.addEventListener("click", () => {
          activeSlide = idx;
          renderDeck();
        });
        deckDotsEl.appendChild(dot);
      });
    }

    if (deckPrevBtn) deckPrevBtn.disabled = activeSlide === 0;
    if (deckNextBtn) {
      deckNextBtn.disabled = activeSlide === slides.length - 1;
    }
  };

  const openDeck = (key) => {
    if (!deckModal || !decks[key]) return;
    activeDeckKey = key;
    activeSlide = 0;
    renderDeck();
    if (typeof deckModal.showModal === "function") {
      deckModal.showModal();
    }
  };

  openAttendanceBtn?.addEventListener("click", () => openDeck("attendance"));
  openFuturePathBtn?.addEventListener("click", () => openDeck("futurepath"));

  if (closeDeckBtn && deckModal) {
    closeDeckBtn.addEventListener("click", () => deckModal.close());
    deckModal.addEventListener("click", (e) => {
      if (e.target === deckModal) deckModal.close();
    });
  }

  deckPrevBtn?.addEventListener("click", () => {
    if (activeSlide > 0) {
      activeSlide -= 1;
      renderDeck();
    }
  });

  deckNextBtn?.addEventListener("click", () => {
    const slides = (decks[activeDeckKey] || decks.attendance).slides;
    if (activeSlide < slides.length - 1) {
      activeSlide += 1;
      renderDeck();
    }
  });

  // 8. Quick navigation hotkeys (Esc -> Hub, 2 -> Outside; Arrow keys inside Deck)
  document.addEventListener("keydown", (e) => {
    if (deckModal?.open) {
      const slides = (decks[activeDeckKey] || decks.attendance).slides;
      if (e.key === "ArrowRight" && activeSlide < slides.length - 1) {
        activeSlide += 1;
        renderDeck();
      } else if (e.key === "ArrowLeft" && activeSlide > 0) {
        activeSlide -= 1;
        renderDeck();
      }
      return;
    }

    if (modal?.open || kioskModal?.open || scrabbleModal?.open) return;
    const tag = document.activeElement?.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey
    ) {
      return;
    }

    if (e.key === "Escape") {
      window.location.assign("../INTRODUCTION.html");
    } else if (e.key === "2") {
      window.location.assign("../OUTSIDE/INTRO.html");
    }
  });
})();
