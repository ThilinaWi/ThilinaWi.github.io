/* =========================================================
   Thilina Wickramarathna — Portfolio
   Edit the SKILLS and PROJECTS arrays below to update the site.
   ========================================================= */

const GITHUB_USER = "ThilinaWi";
const GH = (repo) => `https://github.com/${GITHUB_USER}/${repo}`;
const ICON = (name, file = `${name}-original`) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${file}.svg`;

/* ---------- Skills ---------- */
const SKILLS = [
  {
    title: "Languages", emoji: "💻",
    items: [
      ["Java", ICON("java")], ["JavaScript", ICON("javascript")], ["TypeScript", ICON("typescript")],
      ["Kotlin", ICON("kotlin")], ["Python", ICON("python")], ["PHP", ICON("php")],
      ["C", ICON("c")], ["C++", ICON("cplusplus")],
    ],
  },
  {
    title: "Frontend", emoji: "🎨",
    items: [
      ["React", ICON("react")], ["Vite", ICON("vitejs")], ["Redux", ICON("redux")],
      ["Tailwind CSS", ICON("tailwindcss")], ["HTML5", ICON("html5")], ["CSS3", ICON("css3")],
    ],
  },
  {
    title: "Backend", emoji: "⚙️",
    items: [
      ["Node.js", ICON("nodejs")], ["Express", ICON("express"), true], ["Spring Boot", ICON("spring")],
      ["FastAPI", ICON("fastapi")], ["Flask", ICON("flask"), true], ["Laravel", ICON("laravel")],
      ["Socket.IO", ICON("socketio"), true], ["JWT / OAuth", null],
    ],
  },
  {
    title: "Mobile", emoji: "📱",
    items: [
      ["Android", ICON("android")], ["Kotlin", ICON("kotlin")], ["Flutter", ICON("flutter")],
      ["React Native", ICON("react")], ["Material Design", ICON("materialui")],
    ],
  },
  {
    title: "Data & AI", emoji: "🧠",
    items: [
      ["MongoDB", ICON("mongodb")], ["MySQL", ICON("mysql")], ["scikit-learn", ICON("scikitlearn")],
      ["Jupyter", ICON("jupyter")], ["Pandas", ICON("pandas")],
    ],
  },
  {
    title: "DevOps & Tools", emoji: "🛠️",
    items: [
      ["Docker", ICON("docker")], ["Kafka", ICON("apachekafka"), true], ["Git", ICON("git")],
      ["GitHub", ICON("github"), true], ["Postman", ICON("postman")], ["Figma", ICON("figma")],
    ],
  },
];

/* ---------- Projects ---------- */
// cat: fullstack | backend | ai | mobile | web
// image: put a screenshot in images/projects/ and point to it here (16:9 works best)
const PROJECTS = [
  {
    name: "EventSync", repo: "EventSync-",
    image: "images/projects/eventsync.jpg", cat: "fullstack", icon: "📅", featured: true,
    desc: "API-first, real-time event & RSVP management platform that keeps every attendee in sync.",
    points: [
      "JWT + bcrypt auth with participant / organizer / admin roles",
      "Atomic seat reservation prevents overbooking under concurrency",
      "Optimistic concurrency with versioned edits and 409 conflict handling",
      "Live updates with Socket.IO, Dockerised with CI/CD",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Docker"],
  },
  {
    name: "Smart Campus Operations Hub", repo: "Smart-campus",
    image: "images/projects/smart-campus.svg", cat: "fullstack", icon: "🏫", featured: true, team: true,
    desc: "Role-based campus platform for incident tickets, resource bookings, notifications and admin analytics.",
    points: [
      "USER, ADMIN and TECHNICIAN roles with Spring Security + JWT",
      "Google OAuth sign-in with token verification",
      "Ticket lifecycle, booking approval workflows and analytics dashboards",
    ],
    tags: ["Spring Boot 3", "Java 17", "MongoDB", "React 19", "Vite", "OAuth"],
  },
  {
    name: "EduGuide — AI Learning Platform", repo: "EduGuide_latest",
    image: "images/projects/eduguide.svg", cat: "ai", icon: "🎓", team: true,
    desc: "Unified microservice platform combining an adaptive learning path generator, academic risk predictor, stress prediction and attendance trends.",
    tags: ["React", "FastAPI", "Flask", "ML", "MongoDB", "Docker"],
  },
  {
    name: "Edu Monitor AI", repo: "Edu_Monitor_AI",
    image: "images/projects/edu-monitor-ai.svg", cat: "ai", icon: "🧠",
    desc: "Predicts student stress levels from academic and lifestyle factors with a trained scikit-learn model served through a Flask API.",
    tags: ["Python", "Flask", "scikit-learn", "React", "MongoDB"],
  },
  {
    name: "PrimeRide", repo: "PrimeRide-Vehicle-Rental-With_AI-Powered_MERN_PYTHON",
    image: "images/projects/primeride.svg", cat: "fullstack", icon: "🚗", team: true,
    desc: "Vehicle rental platform to book vehicles, drivers and tour packages, with admin management, reports and AI-powered features.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind", "Python"],
  },
  {
    name: "BizChat", repo: "BizChat",
    image: "images/projects/bizchat.svg", cat: "fullstack", icon: "💬",
    desc: "Business chat application with a TypeScript Express API, access/refresh token auth and Google sign-in, plus a React + Vite web client.",
    tags: ["TypeScript", "Express", "React", "MongoDB", "JWT"],
  },
  {
    name: "Event-Driven Microservices", repo: "microservices-kafka",
    image: "images/projects/microservices-kafka.svg", cat: "backend", icon: "⚡",
    desc: "Order, inventory and billing services behind Spring Cloud Gateway, communicating through Kafka events in KRaft mode.",
    tags: ["Java", "Spring Cloud", "Kafka", "Docker"],
  },
  {
    name: "Food Ordering System", repo: "Food-ordering-system_-microservices-",
    image: "images/projects/food-ordering.svg", cat: "backend", icon: "🍔", team: true,
    desc: "Microservice food ordering system with an API gateway and user, restaurant, order and payment services.",
    tags: ["Node.js", "Express", "API Gateway", "MongoDB", "React"],
  },
  {
    name: "DailyCare", repo: "DailyCare_Wellnesstracking-app_Kotlin",
    image: "images/projects/dailycare.svg", cat: "mobile", icon: "🌿",
    desc: "Android wellness app with a habit tracker, multi-entry mood journal and charts on a live home dashboard.",
    tags: ["Kotlin", "MVVM", "Material Design", "MPAndroidChart"],
  },
  {
    name: "Cricket Club Management System", repo: "Cricket-Club-Managment-System-MERN",
    image: "images/projects/cricket-club.svg", cat: "fullstack", icon: "🏏", team: true,
    desc: "Manages coaching staff, practice sessions, squads, matches, player performance, equipment, news and events for a cricket club.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    name: "Seela Suwa Herath Monastery Welfare", repo: "Seela-suwa-herath-Monastery-Welfare",
    image: "images/projects/seela-suwa-herath.jpg", cat: "web", icon: "🪷",
    desc: "Welfare management system for a monastery with role dashboards, an API layer, PDF reports and email notifications.",
    tags: ["PHP", "MySQL", "JavaScript", "PHPMailer", "FPDF"],
  },
  {
    name: "Bid App", repo: "Bid_app",
    image: "images/projects/bid-app.svg", cat: "fullstack", icon: "🔨",
    desc: "A fully functional bidding web application.",
    tags: ["JavaScript", "Node.js"],
  },
  {
    name: "MindCare", repo: "MindCare",
    image: "images/projects/mindcare.svg", cat: "web", icon: "🩺", team: true,
    desc: "Online medical and customer care system — includes the modules I developed.",
    tags: ["Java", "JavaScript", "CSS"],
  },
  {
    name: "Car Racing Game", repo: "CarGame",
    image: "images/projects/car-game.svg", cat: "mobile", icon: "🏎️",
    desc: "Android car racing game built for my Mobile Application Development module.",
    tags: ["Kotlin", "Android"],
  },
];

const CATEGORIES = [
  ["all", "All"], ["fullstack", "Full Stack"], ["backend", "Microservices"],
  ["ai", "AI / ML"], ["mobile", "Mobile"], ["web", "Web"],
];

/* ---------- Render skills ---------- */
const skillsGrid = document.getElementById("skillsGrid");
skillsGrid.innerHTML = SKILLS.map((g) => `
  <div class="skill-group reveal">
    <h3><span>${g.emoji}</span>${g.title}</h3>
    <div class="chips">
      ${g.items.map(([label, icon, invert]) => `
        <span class="chip">${icon ? `<img src="${icon}" alt="" loading="lazy"${invert ? ' style="filter:invert(1)"' : ""} onerror="this.remove()">` : ""}${label}</span>
      `).join("")}
    </div>
  </div>`).join("");

/* ---------- Render projects ---------- */
const ghIcon = `<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`;
const extIcon = `<svg viewBox="0 0 24 24"><path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/></svg>`;
const catLabel = Object.fromEntries(CATEGORIES);

const grid = document.getElementById("projectsGrid");
grid.innerHTML = PROJECTS.map((p) => `
  <article class="project reveal${p.featured ? " featured" : ""}${p.image ? "" : " no-media"}" data-cat="${p.cat}">
    ${p.image ? `
    <a class="p-media" href="${p.live || GH(p.repo)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
      <img src="${p.image}" alt="" loading="lazy" decoding="async" width="1200" height="675">
      <span class="p-icon">${p.icon}</span>
    </a>` : ""}
    <div class="p-body">
      <div class="p-top">
        ${p.image ? `<span class="p-cat">${catLabel[p.cat]}${p.featured ? " · Featured" : ""}</span>` : `<div class="p-icon">${p.icon}</div>`}
        <div class="p-links">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" aria-label="Live demo of ${p.name}">${extIcon}</a>` : ""}
          <a href="${GH(p.repo)}" target="_blank" rel="noopener" aria-label="Source code of ${p.name} on GitHub">${ghIcon}</a>
        </div>
      </div>
      ${p.image ? "" : `<span class="p-cat">${catLabel[p.cat]}${p.featured ? " · Featured" : ""}</span>`}
      <h3>${p.name}${p.team ? '<span class="badge-team">Team</span>' : ""}</h3>
      <p>${p.desc}</p>
      ${p.points ? `<ul class="p-points">${p.points.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
      <div class="p-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    </div>
  </article>`).join("");

/* ---------- Filters ---------- */
const filters = document.getElementById("filters");
filters.innerHTML = CATEGORIES.map(([key, label], i) => {
  const n = key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === key).length;
  return `<button class="filter${i === 0 ? " active" : ""}" data-filter="${key}" role="tab">${label}<span class="count">${n}</span></button>`;
}).join("");
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filters.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  grid.querySelectorAll(".project").forEach((card) => {
    const show = f === "all" || card.dataset.cat === f;
    card.classList.toggle("hide", !show);
    if (show) card.classList.add("visible");
  });
});

/* ---------- Spotlight hover on project cards ---------- */
grid.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".project");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
});

/* ---------- Typing effect ---------- */
const roles = [
  "full stack web apps", "Spring Boot & Node.js APIs", "event-driven microservices",
  "Android apps in Kotlin", "ML-powered services", "clean, modern UIs",
];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  let ri = 0, ci = roles[0].length, deleting = true;
  const tick = () => {
    const word = roles[ri];
    typed.textContent = word.slice(0, ci);
    let delay = deleting ? 35 : 75;
    if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 300; }
    else if (!deleting && ci === roles[ri].length) { deleting = true; delay = 1800; }
    ci += deleting ? -1 : 1;
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

/* ---------- Nav: scrolled state, active link, mobile menu ---------- */
const nav = document.getElementById("nav");
const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
  let current = "";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { navLinks.classList.remove("open"); menuBtn.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
});

/* ---------- Copy email ---------- */
const toast = document.getElementById("toast");
const showToast = (msg) => { toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200); };
document.getElementById("copyEmail").addEventListener("click", async () => {
  const email = "thilinawicki962@gmail.com";
  try { await navigator.clipboard.writeText(email); showToast("Email copied to clipboard ✓"); }
  catch { showToast(email); }
});

/* ---------- Hide LinkedIn links until a URL is set ---------- */
document.querySelectorAll(".linkedin-link").forEach((a) => {
  if (!a.getAttribute("href").startsWith("http")) a.style.display = "none";
});

/* ---------- Live public repo count from GitHub ---------- */
fetch(`https://api.github.com/users/${GITHUB_USER}`)
  .then((r) => (r.ok ? r.json() : null))
  .then((u) => { if (u && u.public_repos) document.getElementById("repoCount").textContent = u.public_repos; })
  .catch(() => {});

document.getElementById("year").textContent = new Date().getFullYear();
