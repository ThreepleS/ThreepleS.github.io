// Чтобы добавить или отредактировать проект, достаточно поправить этот массив.
const PROJECTS = [
  {
    id: "vpn-simulator-tycoon",
    title: "VPN Simulator Tycoon",
    priorityBadge: "Топ-1 приоритет • Самый времязатратный",
    featured: true,
    category: "active",
    statusLabel: "В разработке",
    statusClass: "status-dev",
    platform: "Roblox",
    codeStatus: "Закрытый код",
    isOpenSource: false,
    description:
      "Самый масштабный и времязатратный проект. Игра-симулятор в Roblox о развитии собственной VPN-инфраструктуры: серверные стойки, маршрутизация, охлаждение, тарифы, репутация и система участков.",
    links: []
  },
  {
    id: "ai-hub",
    title: "AI Hub",
    category: "active",
    statusLabel: "Тестовый режим",
    statusClass: "status-test",
    platform: "Telegram WebApp",
    codeStatus: "Закрытый код",
    isOpenSource: false,
    description:
      "Связыватель AI-провайдеров (OpenRouter, Gemini, Venice и других моделей) в одном удобном Telegram WebApp приложении.",
    links: [
      {
        label: "Открыть в Telegram (@closedchatforllm_bot)",
        url: "https://t.me/closedchatforllm_bot",
        type: "telegram"
      }
    ]
  },
  {
    id: "lightshop",
    title: "LightShop",
    category: "ready",
    statusLabel: "Готов",
    statusClass: "status-ready",
    platform: "Windows / Web (локально)",
    codeStatus: "Открытый код",
    isOpenSource: true,
    description:
      "Лёгкий локальный фоторедактор без рекламы и регистрации (React + FastAPI): слои, режимы наложения, кисти, лассо, волшебная палочка, AI-удаление фона и умное выделение объектов полностью оффлайн.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/ThreepleS/LightShop",
        type: "github"
      }
    ]
  },
  {
    id: "warehouse-boxcalc",
    title: "Склад Калькулятор",
    category: "ready",
    statusLabel: "Готов",
    statusClass: "status-ready",
    platform: "Android / Web",
    codeStatus: "Открытый код",
    isOpenSource: true,
    description:
      "Простой и удобный калькулятор для работы на складе (расчёт коробок и позиций), сделанный буквально за 1 промпт. Есть Android-версия (APK) и веб-версия.",
    links: [
      {
        label: "Открыть веб-версию",
        url: "https://threeples.github.io/warehouse-boxcalc/",
        type: "web"
      },
      {
        label: "GitHub",
        url: "https://github.com/ThreepleS/warehouse-boxcalc",
        type: "github"
      }
    ]
  },
  {
    id: "font-changer",
    title: "Font Changer (exteraGram)",
    category: "ready",
    statusLabel: "Готов",
    statusClass: "status-ready",
    platform: "Android (exteraGram)",
    codeStatus: "Открытый код",
    isOpenSource: true,
    description:
      "Плагин для Telegram-клиента exteraGram: глобальная замена шрифтов во всём интерфейсе (чаты, имена, поиск, подсказки, кнопки, статусы) на любой TTF/OTF. Внутри встроен доработанный шрифт Feral Complete.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/ThreepleS/exteragram-font-changer",
        type: "github"
      }
    ]
  },
  {
    id: "mycard-portfolio",
    title: "Личный сайт-портфолио (MyCard)",
    category: "ready",
    statusLabel: "Готов",
    statusClass: "status-ready",
    platform: "Web (GitHub Pages)",
    codeStatus: "Открытый код",
    isOpenSource: true,
    description:
      "Да, этот сайт тоже проект — статичный одностраничник без админок и бэкенда, собранный за 1 промпт, чтобы наконец красиво собрать в одном месте всё, что накопилось.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/ThreepleS/ThreepleS.github.io",
        type: "github"
      }
    ]
  },
  {
    id: "sbrowser",
    title: "SBrowser",
    category: "frozen",
    statusLabel: "Заморожен",
    statusClass: "status-frozen",
    platform: "Windows / Android",
    codeStatus: "Открытый код",
    isOpenSource: true,
    description:
      "Кросс-платформенный AI-браузер (прототип на Electron и архитектура на Flutter с интеграцией Gemini и Supabase).",
    statusReason: "Нет времени на разработку, в будущем планирую вернуться.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/ThreepleS/SBrowser",
        type: "github"
      }
    ]
  },
  {
    id: "cross-translation",
    title: "Cross-Translation",
    category: "frozen",
    statusLabel: "Заморожен",
    statusClass: "status-frozen",
    platform: "Windows / Telegram",
    codeStatus: "Закрытый код",
    isOpenSource: false,
    description:
      "Удалённый доступ к ПК через Telegram-бота в 60 FPS: стрим экрана (GPU AMD AMF) и системного звука в браузер, управление с телефона через туннель.",
    statusReason: "Заморожен ввиду ненадобности.",
    codeReason:
      "Приложение настраивалось очень тонко под конкретный телефон и ПК и сделано всё через костыли.",
    links: []
  },
  {
    id: "voice-assistant",
    title: "Голосовой ассистент (Неро / Джарвис)",
    category: "frozen",
    statusLabel: "Заброшен",
    statusClass: "status-abandoned",
    platform: "Windows (ПК)",
    codeStatus: "Закрытый код",
    isOpenSource: false,
    description:
      "Эксперименты с голосовым AI-ассистентом для ПК (озвучка, распознавание речи, оверлей, управление мышкой и экраном) — если честно, просто страдал такой хуйней.",
    statusReason: "Заброшен ввиду отсутствия смысла — проект делался просто чтобы скоротать время.",
    codeReason: "Очень тонкая настройка под конкретный ПК + отсутствие функционала.",
    links: []
  },
  {
    id: "bybit-bot",
    title: "Bybit Bot",
    category: "frozen",
    statusLabel: "Заброшен",
    statusClass: "status-abandoned",
    platform: "Windows / Telegram",
    codeStatus: "Закрытый код",
    isOpenSource: false,
    description:
      "Telegram-бот для мониторинга монет и работы с биржей Bybit.",
    statusReason: "Заброшен, потерял актуальность и смысл.",
    codeReason: "Стыдно показывать.",
    links: []
  },
  {
    id: "local-generate",
    title: "LocalGenerate",
    category: "ready",
    statusLabel: "Локальная сборка",
    statusClass: "status-ready",
    platform: "Windows (ПК)",
    codeStatus: "Код скрыт",
    isOpenSource: false,
    description:
      "Локальная генерация фото и видео: чужой проект ComfyUI, просто адаптированный под работу с видеокартой AMD (DirectML) и небольшими локальными модулями.",
    codeReason: "Проект не мой, а то, что дорабатывал, затрагивает конкретный ПК.",
    links: []
  }
];

const ICONS = {
  platform: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>`,
  open: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderStats() {
  const el = document.getElementById("hero-stats");
  if (!el) return;
  const total = PROJECTS.length;
  const openCount = PROJECTS.filter((p) => p.isOpenSource).length;
  const activeCount = PROJECTS.filter((p) => p.category === "active").length;

  el.innerHTML = `
    <span class="stat-chip">Проектов: <strong>${total}</strong></span>
    <span class="stat-chip">В работе / тесте: <strong>${activeCount}</strong></span>
    <span class="stat-chip">Open Source: <strong>${openCount}</strong></span>
  `;
}

function buildCard(project, index) {
  const card = document.createElement("article");
  card.className = `project-card${project.featured ? " featured" : ""}`;
  card.style.setProperty("--delay", `${Math.min(index * 55, 360)}ms`);

  const notesHtml = [];
  if (project.statusReason) {
    notesHtml.push(
      `<div class="note-box"><span class="note-label">Причина:</span>${escapeHtml(project.statusReason)}</div>`
    );
  }
  if (project.codeReason) {
    notesHtml.push(
      `<div class="note-box"><span class="note-label">Почему код скрыт:</span>${escapeHtml(project.codeReason)}</div>`
    );
  }

  const actionsHtml = (project.links || [])
    .map((link) => {
      const icon = ICONS[link.type] || ICONS.open;
      return `<a class="action-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${icon}<span>${escapeHtml(link.label)}</span></a>`;
    })
    .join("");

  card.innerHTML = `
    <div>
      <div class="card-head">
        <div class="card-title-wrap">
          ${project.priorityBadge ? `<span class="priority-badge">${escapeHtml(project.priorityBadge)}</span>` : ""}
          <h2 class="card-title">${escapeHtml(project.title)}</h2>
        </div>
        <span class="status-badge ${escapeHtml(project.statusClass)}">
          <span class="status-dot"></span>
          <span>${escapeHtml(project.statusLabel)}</span>
        </span>
      </div>
      <p class="card-desc" style="margin-top: 14px;">${escapeHtml(project.description)}</p>
    </div>

    ${notesHtml.length ? `<div class="card-notes">${notesHtml.join("")}</div>` : ""}

    <div class="card-meta">
      <div class="meta-tags">
        <span class="meta-chip">${ICONS.platform}<span>${escapeHtml(project.platform)}</span></span>
        <span class="meta-chip ${project.isOpenSource ? "open" : "closed"}">
          ${project.isOpenSource ? ICONS.open : ICONS.lock}
          <span>${escapeHtml(project.codeStatus)}</span>
        </span>
      </div>
      ${actionsHtml ? `<div class="card-actions">${actionsHtml}</div>` : ""}
    </div>
  `;

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  return card;
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    if (filter === "opensource") return p.isOpenSource;
    return p.category === filter;
  });

  filtered.forEach((project, idx) => {
    const card = buildCard(project, idx);
    grid.appendChild(card);
    requestAnimationFrame(() => card.classList.add("is-visible"));
  });
}

function setupFilters() {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });
}

function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const count = 34;
  const dots = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i++) {
    dots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.7
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > width) d.vx *= -1;
      if (d.y < 0 || d.y > height) d.vy *= -1;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(196, 181, 253, 0.55)";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  tick();
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  renderStats();
  renderProjects("all");
  setupFilters();
  initParticles();
});

