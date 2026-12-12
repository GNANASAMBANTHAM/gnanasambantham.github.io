const PROJECT_DETAILS = {
  "trend-micro": {
    tag: "SIEM Integration · Custom Parser",
    title: "Trend Micro Email Security–FortiSIEM Custom Integration",
    summary:
      "Built an end-to-end custom integration between Trend Micro Email Security and FortiSIEM, including authoring a custom parser for structured SOC visibility.",
    problem:
      "Email threat telemetry needed to flow reliably into FortiSIEM with consistent fields so SOC analysts could investigate and correlate email alerts alongside endpoint and identity logs.",
    solution:
      "Engineered the custom log ingestion integration and wrote a custom FortiSIEM parser and event normalization mappings to extract key email threat attributes for detection rules and dashboards.",
    tags: ["FortiSIEM", "Custom Parser", "Event Normalization", "Trend Micro Email Security", "SOC Alerting"],
  },
  "reports-sync": {
    tag: "SIEM Automation · Cloud Sync",
    title: "Custom SIEM Reports Automation (OneDrive Cloud Sync)",
    summary:
      "Automated custom FortiSIEM report generation with scheduled cloud syncing directly to a OneDrive shared path for seamless team access.",
    problem:
      "Manual SIEM report exports and distribution slowed down routine SOC reporting and created friction for stakeholders needing up-to-date operational visibility.",
    solution:
      "Built an automated workflow that generates scheduled custom FortiSIEM reports and syncs output files reliably to a designated OneDrive shared path without manual intervention.",
    tags: ["FortiSIEM", "Scheduled Reports", "Security Automation", "OneDrive Cloud Sync"],
  },
  "aws-normalizer": {
    tag: "Log Pipeline · Event Normalization",
    title: "AWS Log Normalizer",
    summary:
      "Developed an AWS log normalizer to standardize raw cloud security logs into clean, consistent, SIEM-ready event formats.",
    problem:
      "Raw AWS security and audit log records varied in structure, making direct searching, correlation rules, and cross-source investigation inconsistent.",
    solution:
      "Created a normalization layer that parses raw AWS events and maps fields into structured, uniform attributes optimized for SIEM ingestion and rule evaluation.",
    tags: ["AWS Security Logs", "Event Normalization", "SIEM Ingestion", "Log Parsing"],
  },
  "m365-diff": {
    tag: "Schema QA · Tooling",
    title: "Microsoft 365 JSON Event Log Format Comparison",
    summary:
      "Built a JSON comparison utility to diff old and new Microsoft 365 event log schemas and keep SIEM parsers accurate across updates.",
    problem:
      "Upstream changes in Microsoft 365 JSON event log payloads and field values can silently break SIEM parsers or leave blind spots in detection rules.",
    solution:
      "Developed an automated diff tool that compares historical and updated Microsoft 365 JSON event logs side by side, surfacing added, removed, or modified fields before parser deployment.",
    tags: ["Microsoft 365 Logs", "JSON Schema Diff", "Parser Validation", "Detection Coverage"],
  },
  "soc-portal": {
    tag: "SOC Operations · Internal Web App",
    title: "Internal Information Security SOC Web Portal",
    summary:
      "Developed an internal SOC web portal consolidating shift handover, a secure password vault, operational task lists, a knowledge base, and SIEM log-loss report handling.",
    problem:
      "Daily SOC workflows—handovers, SOP notes, shared credentials, task tracking, and SIEM log-loss tracking—were fragmented across separate tools.",
    solution:
      "Built a centralized internal web portal featuring structured shift handovers, a secure password vault, task tracking, a searchable knowledge base for notes and documents, and SIEM log-loss report workflows.",
    tags: ["SOC Portal", "Shift Handover", "Password Vault", "Knowledge Base", "Log-Loss Tracking"],
  },
  "custom-agents": {
    tag: "In Progress · Endpoint Collection",
    title: "Custom SIEM Agents — In Progress",
    summary:
      "Developing custom lightweight SIEM collection agents to overcome agent and volume licensing constraints by collecting only selected security events.",
    problem:
      "Standard SIEM agents and broad event collection can quickly consume licensing quotas by forwarding noisy or low-value telemetry alongside critical alerts.",
    solution:
      "Designing and building custom SIEM agents that selectively filter, collect, and forward only targeted high-priority security events while reducing unnecessary ingestion volume.",
    tags: ["Custom SIEM Agents", "Selective Filtering", "Licensing Optimization", "Telemetry Pipeline"],
  },
};

const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggle = document.getElementById("theme-toggle");
const liveStatus = document.getElementById("live-status");
const prefersDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

function announce(message) {
  if (!liveStatus) return;
  liveStatus.textContent = "";
  requestAnimationFrame(() => {
    liveStatus.textContent = message;
  });
}

function getStoredTheme() {
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getEffectiveTheme() {
  return getStoredTheme() ?? (prefersDarkQuery.matches ? "dark" : "light");
}

function syncThemeLabel() {
  if (!themeToggle) return;
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
}

function syncThemeMeta() {
  if (!themeMeta) return;
  themeMeta.content = getStoredTheme() ?? "light dark";
  syncThemeLabel();
}

if (themeToggle && themeMeta) {
  syncThemeLabel();

  themeToggle.addEventListener("click", () => {
    const systemDark = prefersDarkQuery.matches;
    const current = getEffectiveTheme();
    const target = current === "dark" ? "light" : "dark";
    const systemScheme = systemDark ? "dark" : "light";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {
      // Proceed even if storage is unavailable
    }

    themeMeta.content = target === systemScheme ? "light dark" : target;
    syncThemeLabel();

    if (motionAllowed && typeof themeToggle.animate === "function") {
      themeToggle.animate(
        [{ transform: "rotate(-28deg) scale(0.9)" }, { transform: "rotate(0deg) scale(1)" }],
        { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }

    announce(`Switched to ${target} theme`);
  });

  prefersDarkQuery.addEventListener("change", () => {
    syncThemeLabel();
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      syncThemeMeta();
    }
  });
}

function animateFilteredItems(elements) {
  if (!motionAllowed) return;
  elements.forEach((el, index) => {
    if (typeof el.animate !== "function") return;
    el.animate(
      [
        { opacity: 0, transform: "translateY(10px) scale(0.985)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      {
        duration: 280,
        delay: Math.min(index, 5) * 40,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );
  });
}

// Skill domain filter
const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
const skillRows = document.querySelectorAll("#skills-grid .skill-row");

skillFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.skillFilter;
    skillFilterBtns.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === btn));
    });

    const visibleRows = [];
    skillRows.forEach((row) => {
      const match = filter === "all" || row.dataset.domain === filter;
      row.hidden = !match;
      if (match) visibleRows.push(row);
    });

    animateFilteredItems(visibleRows);
    const count = visibleRows.length;
    announce(`Showing ${count} skill ${count === 1 ? "category" : "categories"}`);
  });
});

// Project category filter
const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("#projects-grid .project-card");

projectFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.projectFilter;
    projectFilterBtns.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === btn));
    });

    const visibleCards = [];
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) visibleCards.push(card);
    });

    animateFilteredItems(visibleCards);
    const count = visibleCards.length;
    announce(`Showing ${count} ${count === 1 ? "project" : "projects"}`);
  });
});

// Copy email action
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  let resetTimer;
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "gnanasambantham321@gmail.com";
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = email;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      helper.remove();
    }

    if (copied) {
      copyEmailBtn.textContent = "Email Copied";
      announce(`Copied ${email} to clipboard`);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2200);
    } else {
      announce(`Email address is ${email}`);
    }
  });
}

// Native <dialog> project modal
const projectDialog = document.getElementById("project-dialog");
const dialogTag = document.getElementById("dialog-tag");
const dialogTitle = document.getElementById("dialog-title");
const dialogSummary = document.getElementById("dialog-summary");
const dialogProblem = document.getElementById("dialog-problem");
const dialogSolution = document.getElementById("dialog-solution");
const dialogTags = document.getElementById("dialog-tags");

if (projectDialog) {
  document.querySelectorAll("[data-project-id]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const data = PROJECT_DETAILS[trigger.dataset.projectId];
      if (!data) return;

      dialogTag.textContent = data.tag;
      dialogTitle.textContent = data.title;
      dialogSummary.textContent = data.summary;
      dialogProblem.textContent = data.problem;
      dialogSolution.textContent = data.solution;
      dialogTags.replaceChildren(
        ...data.tags.map((label) => {
          const li = document.createElement("li");
          li.textContent = label;
          return li;
        })
      );

      projectDialog.showModal();
    });
  });

  projectDialog.addEventListener("close", () => {
    projectDialog.returnValue = "";
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = projectDialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    projectDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    projectDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) {
        projectDialog.close();
      }
      pressedOutside = false;
    });
  }
}

// Progressive reveal animation (only under prefers-reduced-motion: no-preference)
if (motionAllowed && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(
    ".exp-row, .project-card, .skill-row, .credential-box, .contact-banner"
  );
  targets.forEach((el, index) => {
    el.setAttribute("data-reveal", "");
    el.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
  });
  document.documentElement.classList.add("reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-reveal", "visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
