const projects = {
  obstarace: {
    flow: ["React client", "JWT / HttpOnly", ".NET 10 · 4 layers", "PostgreSQL", "AWS S3"],
    description: "React client sends a JWT cookie to a four-layer .NET 10 API, backed by PostgreSQL and AWS S3.",
    notes: [
      "The React and Tailwind client calls a four-layer .NET 10 Web API for obstacle race management.",
      "JWTs are stored in HttpOnly cookies so client-side scripts cannot read them. EF Core handles persistence in PostgreSQL.",
      "AWS S3 stores profile images. MailKit sends automated email notifications.",
    ],
    source: "https://github.com/Kovacevic22/obstarace-aspnetcore",
  },
  multiplayer: {
    flow: ["React NUI / TypeScript", "FiveM client events", "Lua server", "MySQL / oxmysql"],
    description: "The React NUI sends FiveM client events to a Lua server that validates actions and persists state to MySQL through oxmysql.",
    notes: [
      "The React NUI uses TypeScript. Lua handles game rules on the FiveM server and persists data to MySQL through oxmysql.",
      "The server owns the state-budget banking economy and inventory, including physical props.",
      "Client events are treated as requests. Server-side validation is the authority for economy and inventory changes.",
    ],
  },
  rental: {
    flow: ["C# / WinForms", "TCP sockets / JSON", "C# server", "SQL Server"],
    description: "A C# WinForms client sends JSON over TCP sockets to a C# server backed by Microsoft SQL Server.",
    notes: [
      "A C# WinForms client lets landlords manage tenants, contracts, and rental periods.",
      "The client and server communicate over raw TCP sockets. JSON serializes the data exchanged between them.",
      "The server handles requests from the desktop client and uses Microsoft SQL Server for persistence.",
    ],
    source: "https://github.com/Kovacevic22/apartment-rental-system-student-project",
  },
  countries: {
    flow: ["React / Vite", "Fetch API", "Countries REST API", "Search & fact cards"],
    description: "A React and Vite client fetches country records from a REST API, then renders searchable fact cards.",
    notes: [
      "The React and Vite client fetches country data from a REST API and filters the results as the search changes.",
      "SCSS styles the interface and animated cards, which show country facts and short Wikipedia descriptions.",
    ],
    source: "https://github.com/Kovacevic22/Countries-React-App",
    sourceNote: "The original repository link currently returns 404.",
  },
  classifier: {
    flow: [".NET CLI", "Directory scan", "File extension rules", "Category folders"],
    description: "The .NET CLI scans a source directory, maps file extensions to categories, and organizes files after confirmation.",
    notes: [
      "The CLI accepts source and destination paths and supports a scan-only mode.",
      "The project separates the command-line interface, data models, and file classification service.",
      "Files are grouped by extension. The CLI asks for confirmation before organizing them.",
    ],
    source: "https://github.com/Kovacevic22/file-classifier-tool",
  },
  semaphores: {
    flow: ["C / CMake", "Concurrency scenarios", "Semaphore routines", "Coordinated threads"],
    description: "C programs model concurrency problems and use semaphores to coordinate threads.",
    notes: [
      "Each C source file tackles a concurrency exercise, with examples such as dining philosophers, Santa Claus, and river crossing.",
      "Semaphore-based synchronization controls when threads proceed and how they share resources.",
    ],
    source: "https://github.com/Kovacevic22/Little-Book-of-Semaphores-C-Solutions",
  },
  "react-portfolio": {
    flow: ["Vite", "React components", "SCSS styles", "Responsive site"],
    description: "Vite builds React components and SCSS styles into a responsive portfolio.",
    notes: [
      "The previous portfolio uses React components and SCSS to present projects in a responsive layout.",
      "Vite bundles the frontend. The repository links to a deployment on Vercel.",
    ],
    source: "https://github.com/Kovacevic22/Portfolio-React",
  },
  portfolio: {
    flow: ["HTML / CSS / JS", "GitHub Actions", "GitHub Pages", "Interactive portfolio"],
    description: "GitHub Actions publishes static HTML, CSS, and JavaScript to GitHub Pages.",
    notes: [
      "The source is static HTML, CSS, and JavaScript. GitHub Actions stages the site files and publishes them to GitHub Pages.",
      "JavaScript links section navigation to scroll position and renders the selected project's data flow in SVG.",
    ],
    source: "https://github.com/Kovacevic22/Kovacevic22",
  },
};

const stages = [...document.querySelectorAll("[data-stage]")];
const nodes = [...document.querySelectorAll("[data-node]")];
const navLinks = [...document.querySelectorAll("[data-nav]")];
const layout = document.querySelector(".layout");
const track = document.querySelector(".rail-track");
const branchPaths = [...track.querySelectorAll("[data-branch]")];
const branchDots = [...track.querySelectorAll("circle")];
const packet = document.querySelector(".packet");
const railFill = document.querySelector(".rail-fill");
const mobileProgress = document.querySelector(".mobile-progress span");
const readoutStage = document.querySelector("#readout-stage");
const readoutOffset = document.querySelector("#readout-offset");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const desktopRail = matchMedia("(min-width: 1024px)");

const rows = [...document.querySelectorAll("[data-project]")];
let matchingRows = rows;
const dialog = document.querySelector("#architecture-notes");
const diagram = document.querySelector(".diagram");
const flow = diagram.querySelector(".flow");
const terminalA = flow.querySelector(".terminal-a");
const terminalB = flow.querySelector(".terminal-b");
const labels = [...flow.querySelectorAll(".flow-node text")];
const projectControls = [...diagram.querySelectorAll("[data-direction]")];
const search = document.querySelector(".project-search input");
const projectCount = document.querySelector("#project-count");
const projectEmpty = document.querySelector("#project-empty");
const repoHeading = document.querySelector(".repo-heading");

let hoveredRow;
let focusedRow;
let manualRow;
let manualOffset;
let visibleRow = rows[0];
let displayedRow;

function renderDiagram() {
  const row = [hoveredRow, focusedRow, manualRow, visibleRow].find((item) => matchingRows.includes(item)) ?? matchingRows[0];
  diagram.hidden = !row;
  if (displayedRow === row) return;
  displayedRow?.classList.remove("is-previewed");
  displayedRow = row;
  if (!row) return;
  row.classList.add("is-previewed");

  const project = projects[row.dataset.project];
  const number = matchingRows.indexOf(row);
  diagram.querySelector(".diagram-project").textContent = row.querySelector("h3, h4").textContent;
  diagram.querySelector(".diagram-index").textContent = `${String(number + 1).padStart(2, "0")} / ${String(matchingRows.length).padStart(2, "0")}`;
  flow.querySelector("title").textContent = project.description;
  labels.forEach((label, index) => { label.textContent = project.flow[index] ?? ""; });

  const split = project.flow.length === 5;
  const rectangle = terminalA.querySelector("rect");
  rectangle.setAttribute("x", split ? "7.5" : "69.5");
  rectangle.setAttribute("width", split ? "141" : "183");
  labels[3].setAttribute("x", split ? "78" : "161");
  terminalB.toggleAttribute("hidden", !split);
  flow.classList.toggle("is-split", split);

  projectControls[0].setAttribute("aria-disabled", String(number === 0));
  projectControls[1].setAttribute("aria-disabled", String(number === matchingRows.length - 1));
}

for (const control of projectControls) {
  control.hidden = false;
  control.addEventListener("click", () => {
    const target = matchingRows[matchingRows.indexOf(displayedRow) + Number(control.dataset.direction)];
    if (!target) return;
    manualRow = target;
    manualOffset = scrollY;
    focusedRow = undefined;
    renderDiagram();
  });
}

for (const row of rows) {
  row.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    hoveredRow = row;
    renderDiagram();
  });
  row.addEventListener("pointerleave", () => {
    if (hoveredRow !== row) return;
    hoveredRow = undefined;
    renderDiagram();
  });

  const button = row.querySelector("[data-notes]");
  button.hidden = false;
  button.addEventListener("focus", () => {
    if (!button.matches(":focus-visible")) return;
    focusedRow = row;
    renderDiagram();
  });
  button.addEventListener("blur", () => {
    focusedRow = undefined;
    renderDiagram();
  });
  button.addEventListener("click", () => {
    manualRow = row;
    manualOffset = scrollY;
    renderDiagram();

    const project = projects[row.dataset.project];
    dialog.querySelector("#notes-title").textContent = row.querySelector("h3, h4").textContent;
    dialog.querySelector(".notes-flow").textContent = project.flow.join(" → ");
    dialog.querySelector(".notes-list").replaceChildren(...project.notes.map((note) => {
      const item = document.createElement("li");
      item.textContent = note;
      return item;
    }));
    const source = dialog.querySelector(".source-link");
    source.hidden = !project.source;
    if (project.source) {
      source.href = project.source;
      source.textContent = project.sourceNote ? "Original GitHub link ↗" : "View repository ↗";
    } else {
      source.removeAttribute("href");
    }
    const note = dialog.querySelector(".source-note");
    note.hidden = !project.sourceNote;
    note.textContent = project.sourceNote ?? "";
    dialog.showModal();
  });
}

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const toast = document.querySelector(".toast");
const email = document.querySelector(".email-address");
let toastTimer;

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.textContent = "";
  }, 3500);
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      showToast("Email copied.");
    } catch {
      location.href = "#contact";
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(email);
      selection?.removeAllRanges();
      selection?.addRange(range);
      showToast("Email selected. Copy it from Contact.");
    }
  });
}

let positions = [];
let stops = [];
let rowPositions = [];
let branchPositions = [];
let maxOffset = 0;
let viewportHeight = 0;
let activeStage = -1;
let lastPercent = -1;
let lastFrame = 0;
let packetPosition = 0;
let velocity = 0;
let frameId = 0;

function scheduleFrame() {
  if (!frameId) frameId = requestAnimationFrame(updateScroll);
}

function drawBranches() {
  const relative = positions.map((position) => position - positions[0]);
  const ranges = [
    { start: relative[0] + 38, end: relative[1] - 22, from: 39.5, lane: 25.5 },
    { start: relative[1] + 26, end: relative[3] - 28, from: 39.5, lane: 25.5 },
    { start: relative[2] + 25, end: relative[2] + Math.min(200, (relative[3] - relative[2]) * 0.55), from: 25.5, lane: 11.5 },
  ];
  branchPositions = ranges.map(({ start, end, from, lane }, index) => {
    const bend = Math.min(16, (end - start) / 4);
    const dot = start + (end - start) * (index === 1 ? 0.26 : 0.55);
    branchPaths[index].setAttribute("d", `M${from} ${start} c0 ${bend} ${lane - from} ${bend} ${lane - from} ${bend * 2} V${end - bend * 2} c0 ${bend} ${from - lane} ${bend} ${from - lane} ${bend * 2}`);
    branchDots[index].setAttribute("cx", String(lane));
    branchDots[index].setAttribute("cy", String(dot));
    return dot;
  });
}

function measure() {
  const y = scrollY;
  viewportHeight = document.documentElement.clientHeight;
  maxOffset = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
  const origin = layout.getBoundingClientRect().top;
  const anchors = stages.map((stage) => stage.getBoundingClientRect().top);
  positions = stages.map((stage) => {
    const label = stage.firstElementChild.getBoundingClientRect();
    return label.top + label.height / 2 - origin;
  });
  const activationLine = viewportHeight * 0.29;
  stops = anchors.map((top, index) => index === 0 ? 0 : Math.max(0, Math.min(top + y - activationLine, maxOffset)));
  rowPositions = matchingRows.map((row) => row.getBoundingClientRect().top + y);
  positions.forEach((top, index) => nodes[index].style.setProperty("--node-y", `${top}px`));
  track.style.top = `${positions[0]}px`;
  track.style.height = `${positions.at(-1) - positions[0]}px`;
  drawBranches();
  scheduleFrame();
}

function updateScroll(timestamp) {
  frameId = 0;
  const y = scrollY;
  const progress = maxOffset ? Math.max(0, Math.min(y / maxOffset, 1)) : 0;
  const percent = Math.round(progress * 100);
  mobileProgress.style.transform = `scaleX(${progress})`;
  if (percent !== lastPercent) {
    readoutOffset.textContent = `${percent}%`;
    lastPercent = percent;
  }

  const index = Math.max(0, stops.findLastIndex((stop) => y + 1 >= stop));
  if (index !== activeStage) {
    stages[activeStage]?.classList.remove("is-current");
    activeStage = index;
    stages[index].classList.add("is-current");
    readoutStage.textContent = `0${index + 1}/04`;
    for (const link of [...nodes, ...navLinks]) {
      if ((link.dataset.node ?? link.dataset.nav) === stages[index].dataset.stage) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  const end = stops[index + 1];
  const fraction = end ? Math.max(0, Math.min((y - stops[index]) / (end - stops[index]), 1)) : 0;
  const distance = (positions[index + 1] ?? positions[index]) - positions[index];
  const target = positions[index] - positions[0] + distance * fraction;
  const elapsed = Math.min(0.032, Math.max(0.001, (timestamp - lastFrame) / 1000));
  lastFrame = timestamp;

  if (!desktopRail.matches || reducedMotion.matches || (Math.abs(target - packetPosition) < 0.3 && Math.abs(velocity) < 2)) {
    packetPosition = target;
    velocity = 0;
  } else {
    velocity += ((target - packetPosition) * 250 - velocity * 37) * elapsed;
    packetPosition += velocity * elapsed;
    scheduleFrame();
  }
  const railLength = positions.at(-1) - positions[0];
  const bounded = Math.max(0, Math.min(packetPosition, railLength));
  packet.style.transform = `translate3d(0,${bounded}px,0)`;
  railFill.style.transform = `scaleY(${railLength ? bounded / railLength : 0})`;
  branchDots.forEach((dot, index) => dot.classList.toggle("is-passed", bounded >= branchPositions[index]));

  if (manualRow && Math.abs(y - manualOffset) > 24) manualRow = undefined;
  const rowIndex = Math.max(0, rowPositions.findLastIndex((top) => y + viewportHeight * 0.58 >= top));
  visibleRow = matchingRows[rowIndex];
  renderDiagram();
}

const searchTerms = rows.map((row) => `${row.textContent} ${projects[row.dataset.project].flow.join(" ")}`.toLowerCase());
search.closest("label").hidden = false;
search.addEventListener("input", () => {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  matchingRows = rows.filter((row, index) => {
    const match = terms.every((term) => searchTerms[index].includes(term));
    row.hidden = !match;
    return match;
  });
  projectCount.textContent = terms.length ? `${matchingRows.length} matching projects.` : "";
  projectEmpty.hidden = Boolean(matchingRows.length);
  repoHeading.hidden = !rows.slice(rows.indexOf(repoHeading.nextElementSibling)).some((row) => !row.hidden);
  visibleRow = matchingRows[0];
  manualRow = undefined;
  displayedRow?.classList.remove("is-previewed");
  displayedRow = undefined;
  renderDiagram();
  measure();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || dialog.open) return;
  if (event.target.closest("input, textarea, select, [contenteditable]")) return;
  event.preventDefault();
  search.focus();
});

window.addEventListener("scroll", scheduleFrame, { passive: true });
window.addEventListener("resize", measure, { passive: true });
reducedMotion.addEventListener("change", scheduleFrame);
layout.querySelector(".rail").hidden = false;
new ResizeObserver(measure).observe(layout);
document.fonts.ready.then(measure);
measure();



const appearance = document.querySelector(".appearance");
const themeButtons = [...appearance.querySelectorAll("[data-theme-choice]")];
const themeColor = document.querySelector("meta[name=theme-color]");
let trailColor;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const palette = getComputedStyle(document.documentElement);
  themeColor.content = palette.getPropertyValue("--background").trim();
  trailColor = palette.getPropertyValue("--accent").trim();
  for (const button of themeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
  }
}

applyTheme(document.documentElement.dataset.theme ?? "dark");
appearance.hidden = false;
for (const button of themeButtons) {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeChoice;
    applyTheme(theme);
    try { localStorage.setItem("portfolio-appearance", theme); } catch {}
    appearance.open = false;
    appearance.querySelector("summary").focus();
  });
}

document.addEventListener("pointerdown", (event) => {
  if (appearance.open && !appearance.contains(event.target)) appearance.open = false;
});
appearance.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !appearance.open) return;
  appearance.open = false;
  appearance.querySelector("summary").focus();
});

const trailCanvas = document.querySelector(".pointer-trail");
const trailContext = trailCanvas.getContext("2d");
const mouse = matchMedia("(hover: hover) and (any-pointer: fine)");
const glyphs = [];
let trailFrame = 0;
let trailEnabled = false;
let lastPoint;
let nextGlyph = 0;

function sizeTrail() {
  const scale = Math.min(devicePixelRatio, 2);
  trailCanvas.width = Math.round(innerWidth * scale);
  trailCanvas.height = Math.round(innerHeight * scale);
  trailContext.setTransform(scale, 0, 0, scale, 0, 0);
  trailContext.font = '12px "JetBrains Mono", monospace';
}

function drawTrail(timestamp) {
  trailFrame = 0;
  trailContext.clearRect(0, 0, innerWidth, innerHeight);
  while (glyphs.length && timestamp - glyphs[0].time >= 430) glyphs.shift();
  trailContext.fillStyle = trailColor;
  for (const glyph of glyphs) {
    const age = Math.max(0, timestamp - glyph.time);
    trailContext.globalAlpha = 0.48 * (1 - age / 430);
    trailContext.fillText(glyph.digit, glyph.x + 11, glyph.y + 13 + age / 70);
  }
  if (glyphs.length) trailFrame = requestAnimationFrame(drawTrail);
}

function setTrail(enabled) {
  trailEnabled = enabled;
  trailCanvas.hidden = !enabled;
  if (enabled) {
    sizeTrail();
  } else {
    cancelAnimationFrame(trailFrame);
    trailFrame = 0;
    glyphs.length = 0;
    lastPoint = undefined;
  }
}

function syncTrailAvailability() {
  if (!mouse.matches || reducedMotion.matches) setTrail(false);
}

document.addEventListener("click", (event) => {
  const pointerClick = event.detail > 0 && (!event.pointerType || event.pointerType === "mouse");
  if (!trailContext || !mouse.matches || reducedMotion.matches || !pointerClick) return;
  if (event.target.closest("a, button, input, select, textarea, label, summary, dialog, [role=button], [role=link], [contenteditable]")) return;
  if (window.getSelection()?.isCollapsed === false) return;
  setTrail(!trailEnabled);
});
mouse.addEventListener("change", syncTrailAvailability);
reducedMotion.addEventListener("change", syncTrailAvailability);
window.addEventListener("resize", () => { if (trailEnabled) sizeTrail(); }, { passive: true });
window.addEventListener("pointermove", (event) => {
  if (!trailEnabled || event.pointerType !== "mouse" || dialog.open) return;
  const { clientX: x, clientY: y } = event;
  if (lastPoint && Math.hypot(x - lastPoint.x, y - lastPoint.y) < 19) return;
  lastPoint = { x, y };
  glyphs.push({ x, y, time: performance.now(), digit: String(nextGlyph) });
  nextGlyph = 1 - nextGlyph;
  if (glyphs.length > 24) glyphs.shift();
  if (!trailFrame) trailFrame = requestAnimationFrame(drawTrail);
}, { passive: true });

syncTrailAvailability();
