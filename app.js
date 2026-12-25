/* ==========================================================================
   BetterTab TV — Zero-Dependency Work & Chill New Tab Dashboard
   ========================================================================== */

const STORAGE_KEY = "bettertab_tv_state_v1";
const DB_NAME = "bettertab_video_wallpapers";
const STORE_NAME = "videos";

// Expanded presets matching the 2x2 / 2x4 / 4x2 / 4x4 inspector controls
const SIZE_PRESETS = {
  "2x2": { w: 215, h: 205 },
  "2x4": { w: 215, h: 350 },
  "4x2": { w: 390, h: 200 },
  "4x4": { w: 420, h: 340 },
  "1x1": { w: 205, h: 195 },
  "2x1": { w: 360, h: 175 },
  "1x2": { w: 230, h: 360 },
  "3x1": { w: 710, h: 112 }
};

let activeInspectorWidgetId = null;

const getFavicon = (url) => {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  } catch {
    return "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%233b82f6'/><text x='32' y='42' font-size='30' text-anchor='middle' fill='white'>🌐</text></svg>";
  }
};

function buildWorkReferenceWidgets(gmailEmail = "") {
  return [
    {
      id: "w-todo",
      type: "todo",
      title: "To-do",
      theme: "light",
      surface: "glass",
      size: "4x2",
      x: 24,
      y: 76,
      w: 315,
      h: 195,
      data: {
        items: [
          { id: "1", text: "Reply to emails", done: false },
          { id: "2", text: "Finish the latest draft of the video", done: false },
          { id: "3", text: "24", done: false }
        ]
      }
    },
    {
      id: "w-editor-note",
      type: "note",
      title: "Quick Note",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 24,
      y: 288,
      w: 165,
      h: 198,
      data: { text: "B  I  U  S  •  Drafting launch notes..." }
    },
    {
      id: "w-calendar",
      type: "calendar",
      title: "Calendar",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 204,
      y: 288,
      w: 165,
      h: 198,
      data: {}
    },
    {
      id: "w-ny-clock",
      type: "world-single",
      title: "New York",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 590,
      y: 76,
      w: 155,
      h: 180,
      data: { city: "New York", tz: "America/New_York" }
    },
    {
      id: "w-yellow-note",
      type: "note",
      title: "Working",
      theme: "yellow",
      surface: "glass",
      size: "2x2",
      x: 760,
      y: 76,
      w: 175,
      h: 180,
      data: { text: "16 Dec 2026\nShip v0.2.0 build" }
    },
    {
      id: "w-folder-work",
      type: "folder",
      title: "Apps",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 950,
      y: 76,
      w: 165,
      h: 180,
      data: {
        apps: [
          { title: "Gmail", url: "https://mail.google.com" },
          { title: "GitHub", url: "https://github.com" },
          { title: "Notion", url: "https://www.notion.so" },
          { title: "Notes", url: "https://keep.google.com" }
        ]
      }
    },
    {
      id: "w-gmail-multi",
      type: "accounts",
      title: "Gmail",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 1130,
      y: 76,
      w: 205,
      h: 180,
      data: {
        provider: "gmail",
        accounts: [gmailEmail || "primary@gmail.com", "team@gmail.com"]
      }
    },
    {
      id: "w-heatmap",
      type: "heatmap",
      title: "Contributions",
      theme: "light",
      surface: "glass",
      size: "4x2",
      x: 430,
      y: 288,
      w: 355,
      h: 178,
      data: { handle: "@github", streak: "7 day streak" }
    },
    {
      id: "w-review",
      type: "review",
      title: "To review",
      theme: "dark",
      surface: "dark",
      size: "4x2",
      x: 800,
      y: 288,
      w: 315,
      h: 178,
      data: { status: "Not connected yet." }
    },
    {
      id: "w-drive-multi",
      type: "accounts",
      title: "Drive",
      theme: "light",
      surface: "glass",
      size: "2x2",
      x: 1130,
      y: 288,
      w: 205,
      h: 198,
      data: {
        provider: "drive",
        accounts: [gmailEmail || "primary@gmail.com", "workspace@gmail.com"]
      }
    }
  ];
}

/* Default layouts modeled directly after Work (image 1) and Chill (image 2) */
function createDefaultState() {
  return {
    activeMode: "work",
    gmailEmail: "",
    modes: {
      work: {
        settings: {
          bgType: "preset", // preset | video-file | video-url | image-url
          bgUrl: "",
          parallax: 18,
          dim: 10,
          clockFormat: "24",
          clockSize: 100,
          clockOpacity: 95,
          showSearch: true,
          gridSnap: true
        },
        dock: [
          { id: "d1", title: "GitHub", url: "https://github.com" },
          { id: "d2", title: "Gmail", url: "https://mail.google.com" },
          { id: "d3", title: "Google Drive", url: "https://drive.google.com" },
          { id: "d4", title: "Calendar", url: "https://calendar.google.com" },
          { id: "d5", title: "Notion", url: "https://www.notion.so" },
          { id: "d6", title: "ChatGPT", url: "https://chatgpt.com" },
          { id: "d7", title: "Linear", url: "https://linear.app" }
        ],
        widgets: buildWorkReferenceWidgets("")
      },
      chill: {
        settings: {
          bgType: "preset",
          bgUrl: "",
          parallax: 22,
          dim: 12,
          clockFormat: "12",
          clockSize: 100,
          clockOpacity: 94,
          showSearch: true,
          gridSnap: true
        },
        dock: [
          { id: "c1", title: "YouTube", url: "https://www.youtube.com" },
          { id: "c2", title: "Netflix", url: "https://www.netflix.com" },
          { id: "c3", title: "Prime Video", url: "https://www.primevideo.com" },
          { id: "c4", title: "Spotify", url: "https://open.spotify.com" },
          { id: "c5", title: "Instagram", url: "https://www.instagram.com" },
          { id: "c6", title: "Reddit", url: "https://www.reddit.com" },
          { id: "c7", title: "Crunchyroll", url: "https://www.crunchyroll.com" },
          { id: "c8", title: "Apple TV+", url: "https://tv.apple.com" },
          { id: "c9", title: "Pinterest", url: "https://www.pinterest.com" }
        ],
        widgets: [
          {
            id: "c-todo",
            type: "todo",
            title: "To-Do",
            theme: "light",
            surface: "glass",
            size: "1x1",
            x: 22,
            y: 74,
            w: 195,
            h: 215,
            data: {
              items: [
                { id: "ct1", text: "Watch new episode", done: false },
                { id: "ct2", text: "Order dinner", done: true },
                { id: "ct3", text: "Update weekend playlist", done: false }
              ]
            }
          },
          {
            id: "c-green-note",
            type: "note",
            title: "Chill Notes",
            theme: "green",
            surface: "glass",
            size: "1x1",
            x: 22,
            y: 304,
            w: 195,
            h: 195,
            data: { text: "Movie night picks:\n• Dune Part Two\n• Interstellar IMAX\n• Severance S2" }
          },
          {
            id: "c-keep-watching",
            type: "media",
            title: "Keep Watching",
            theme: "glass-chill",
            surface: "clear",
            size: "3x1",
            x: 335,
            y: 530,
            w: 710,
            h: 112,
            data: {
              items: [
                {
                  service: "Netflix",
                  title: "Suits",
                  ep: "S4 E3 • 32m left",
                  progress: 55,
                  url: "https://www.netflix.com"
                },
                {
                  service: "Prime Video",
                  title: "The Office (US)",
                  ep: "S5 E14 • 18m left",
                  progress: 72,
                  url: "https://www.primevideo.com"
                },
                {
                  service: "Netflix",
                  title: "Friends",
                  ep: "S8 E9 • 11m left",
                  progress: 80,
                  url: "https://www.netflix.com"
                }
              ]
            }
          }
        ]
      }
    }
  };
}

let state = loadState();
let contextTarget = null; // { kind: 'dock' | 'widget', id }
let editingDockId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return parsed && parsed.modes ? parsed : createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function currentModeObj() {
  return state.modes[state.activeMode];
}

/* ==========================================================================
   IndexedDB Helper for Local Video Wallpapers (Separate per Mode)
   ========================================================================== */
function openVideoDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveVideoBlob(modeKey, file) {
  const db = await openVideoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(file, `video_${modeKey}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getVideoBlob(modeKey) {
  const db = await openVideoDB();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).get(`video_${modeKey}`);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}

/* ==========================================================================
   Gmail Account Detection & Quick Access
   ========================================================================== */
function initGmailAccount() {
  if (typeof chrome !== "undefined" && chrome.identity && chrome.identity.getProfileUserInfo) {
    chrome.identity.getProfileUserInfo({ accountStatus: "ANY" }, (info) => {
      if (info && info.email && !state.gmailEmail) {
        state.gmailEmail = info.email;
        saveState();
      }
      renderGmailBadge();
    });
  } else {
    renderGmailBadge();
  }
}

function renderGmailBadge() {
  const email = state.gmailEmail;
  const addrEl = document.getElementById("gmail-address");
  const subEl = document.getElementById("gmail-sub");
  const avatarEl = document.getElementById("gmail-avatar");

  if (email) {
    addrEl.textContent = email;
    subEl.textContent = "Open Gmail Inbox ↗";
    avatarEl.textContent = email[0].toUpperCase();
  } else {
    addrEl.textContent = "Gmail Account";
    subEl.textContent = "Click to open or link";
    avatarEl.textContent = "G";
  }
}

function getGmailUrl() {
  if (state.gmailEmail) {
    return `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(state.gmailEmail)}`;
  }
  return "https://mail.google.com";
}

/* ==========================================================================
   Animated 3D Parallax Wallpaper Engine + Video Wallpaper Support
   ========================================================================== */
const canvas = document.getElementById("parallax-canvas");
const ctx = canvas.getContext("2d");
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;
let activeVideoObjectUrl = null;

function resizeCanvas() {
  canvas.width = window.innerWidth + 60;
  canvas.height = window.innerHeight + 60;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

window.addEventListener("mousemove", (e) => {
  targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

async function applyWallpaper() {
  const { settings } = currentModeObj();
  const videoEl = document.getElementById("bg-video");
  const imgEl = document.getElementById("bg-image");
  const horizonEl = document.getElementById("horizon-foreground");
  const vignetteEl = document.getElementById("wallpaper-vignette");

  vignetteEl.style.background = `rgba(0, 0, 0, ${settings.dim / 100})`;

  if (activeVideoObjectUrl) {
    URL.revokeObjectURL(activeVideoObjectUrl);
    activeVideoObjectUrl = null;
  }

  videoEl.style.display = "none";
  videoEl.pause();
  imgEl.style.display = "none";
  canvas.style.display = "none";
  horizonEl.classList.remove("active");

  if (settings.bgType === "video-file") {
    const blob = await getVideoBlob(state.activeMode);
    if (blob) {
      activeVideoObjectUrl = URL.createObjectURL(blob);
      videoEl.src = activeVideoObjectUrl;
      videoEl.style.display = "block";
      videoEl.play().catch(() => {});
      return;
    }
  }

  if (settings.bgType === "video-url" && settings.bgUrl) {
    videoEl.src = settings.bgUrl;
    videoEl.style.display = "block";
    videoEl.play().catch(() => {});
    return;
  }

  if (settings.bgType === "image-url" && settings.bgUrl) {
    imgEl.style.backgroundImage = `url("${settings.bgUrl}")`;
    imgEl.style.backgroundSize = "cover";
    imgEl.style.backgroundPosition = "center";
    imgEl.style.display = "block";
    return;
  }

  canvas.style.display = "block";
  if (state.activeMode === "chill") {
    horizonEl.classList.add("active");
  }
}

function drawParallaxScene(time) {
  const { settings } = currentModeObj();
  const depth = settings.parallax || 0;
  mouseX += (targetMouseX - mouseX) * 0.06;
  mouseY += (targetMouseY - mouseY) * 0.06;

  const stage = document.getElementById("wallpaper-stage");
  stage.style.transform = `translate3d(${-mouseX * depth}px, ${-mouseY * depth}px, 0)`;

  if (canvas.style.display !== "none") {
    const w = canvas.width;
    const h = canvas.height;
    const t = time * 0.0004;

    if (state.activeMode === "work") {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
      sky.addColorStop(0, "#3b82c4");
      sky.addColorStop(0.55, "#7ec4e8");
      sky.addColorStop(1, "#d9eef8");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255,255,255,0.42)";
      for (let i = 0; i < 5; i++) {
        const cx = ((i * 340 + t * 50) % (w + 300)) - 150 + mouseX * 10;
        const cy = h * (0.14 + (i % 3) * 0.06);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 150, 32, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#3f6a58";
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.45);
      ctx.quadraticCurveTo(w * 0.25, h * 0.34, w * 0.48, h * 0.56);
      ctx.quadraticCurveTo(w * 0.72, h * 0.32, w, h * 0.44);
      ctx.lineTo(w, h);
      ctx.fill();

      const leftSlope = ctx.createLinearGradient(0, h * 0.42, w * 0.55, h);
      leftSlope.addColorStop(0, "#4b7c38");
      leftSlope.addColorStop(1, "#1e3a1a");
      ctx.fillStyle = leftSlope;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.42 + mouseY * 14);
      ctx.bezierCurveTo(w * 0.26, h * 0.48, w * 0.38, h * 0.72, w * 0.49, h);
      ctx.lineTo(0, h);
      ctx.fill();

      const rightSlope = ctx.createLinearGradient(w, h * 0.42, w * 0.45, h);
      rightSlope.addColorStop(0, "#5c8d3e");
      rightSlope.addColorStop(1, "#213f1c");
      ctx.fillStyle = rightSlope;
      ctx.beginPath();
      ctx.moveTo(w, h * 0.41 + mouseY * 14);
      ctx.bezierCurveTo(w * 0.72, h * 0.49, w * 0.6, h * 0.72, w * 0.51, h);
      ctx.lineTo(w, h);
      ctx.fill();
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
      sky.addColorStop(0, "#2b4278");
      sky.addColorStop(0.45, "#6574a8");
      sky.addColorStop(0.82, "#c6a49a");
      sky.addColorStop(1, "#f2d3b3");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(255, 224, 210, 0.16)";
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 420 + t * 35) % (w + 400)) - 200;
        const cy = h * (0.18 + i * 0.08);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 240, 26, -0.05, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#2d3b63";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.65);
      ctx.lineTo(w * 0.22, h * 0.54 + mouseY * 8);
      ctx.lineTo(w * 0.48, h * 0.59 + mouseY * 8);
      ctx.lineTo(w * 0.74, h * 0.51 + mouseY * 8);
      ctx.lineTo(w, h * 0.57 + mouseY * 8);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();
    }
  }

  requestAnimationFrame(drawParallaxScene);
}
requestAnimationFrame(drawParallaxScene);

/* ==========================================================================
   Clock & Date Renderer
   ========================================================================== */
function updateClock() {
  const { settings } = currentModeObj();
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");

  if (settings.clockFormat === "12") {
    hours = hours % 12 || 12;
  } else {
    hours = String(hours).padStart(2, "0");
  }

  const timeEl = document.getElementById("clock-time");
  const dateEl = document.getElementById("clock-date");
  const wrapEl = document.getElementById("hero-clock-wrap");

  timeEl.textContent = `${hours}:${minutes}`;
  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  dateEl.textContent = `${formattedDate} • 23°C`;

  wrapEl.style.setProperty("--clock-scale", settings.clockSize / 100);
  wrapEl.style.opacity = settings.clockOpacity / 100;
}
setInterval(updateClock, 1000);

/* ==========================================================================
   Widget Renderer + Inspector + Free Dragging + Corner Resizing
   ========================================================================== */
function renderExtendedWidgetBody(w) {
  if (w.type === "accounts") {
    const isDrive = w.data.provider === "drive";
    const iconUrl = isDrive
      ? "https://www.google.com/s2/favicons?domain=drive.google.com&sz=64"
      : "https://www.google.com/s2/favicons?domain=mail.google.com&sz=64";
    const baseUrl = isDrive ? "https://drive.google.com/drive/u/" : "https://mail.google.com/mail/u/";
    const accounts = w.data.accounts || [];

    const div = document.createElement("div");
    div.innerHTML = `
      <div class="account-card-head">
        <img src="${iconUrl}" width="22" height="22" alt="" />
        <span>${escapeHtml(w.title)}</span>
      </div>
      <div class="account-rows">
        ${accounts
          .map(
            (acc, idx) =>
              `<a class="account-row" href="${baseUrl}${idx}/" title="${escapeHtml(acc)}">${escapeHtml(acc)}</a>`
          )
          .join("")}
      </div>
    `;
    return div;
  }

  if (w.type === "world-single") {
    const now = new Date();
    const tz = w.data.tz || "America/New_York";
    let timeStr = "";
    try {
      timeStr = now.toLocaleTimeString([], { timeZone: tz, hour: "2-digit", minute: "2-digit" });
    } catch {
      timeStr = "11:02 AM";
    }
    const div = document.createElement("div");
    div.className = "world-clock-body";
    div.innerHTML = `
      <div>
        <div style="font-size:15px;font-weight:700;">${escapeHtml(w.data.city || w.title)}</div>
        <div style="font-size:11px;opacity:0.65;">${escapeHtml(tz)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <span style="width:7px;height:7px;border-radius:50%;background:#ef4444;"></span>
        <span class="wc-big">${timeStr}</span>
      </div>
    `;
    return div;
  }

  if (w.type === "calendar") {
    const now = new Date();
    const month = now.toLocaleDateString(undefined, { month: "short" });
    const day = now.getDate();
    const cells = Array.from({ length: 28 }, (_, i) => {
      const d = i + 1;
      return `<span class="cal-cell ${d === day ? "today" : ""}">${d}</span>`;
    }).join("");
    const div = document.createElement("div");
    div.className = "cal-widget";
    div.innerHTML = `
      <div class="cal-top">
        <span class="cal-month">${month}</span>
        <span class="cal-day-big">${day}</span>
      </div>
      <div class="cal-grid">${cells}</div>
    `;
    return div;
  }

  if (w.type === "heatmap") {
    const cells = Array.from({ length: 72 }, (_, i) => {
      const lvl = (i * 7) % 11 > 8 ? "l3" : (i * 5) % 9 > 6 ? "l2" : (i * 3) % 7 > 4 ? "l1" : "";
      return `<span class="heatmap-cell ${lvl}"></span>`;
    }).join("");
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.flexDirection = "column";
    div.style.height = "100%";
    div.innerHTML = `
      <div style="font-size:12px;font-weight:600;">${escapeHtml(w.data.handle || "@github")}</div>
      <div class="heatmap-grid">${cells}</div>
      <div class="heatmap-footer">
        <span>Activity</span>
        <strong style="color:#15803d;">${escapeHtml(w.data.streak || "7 day streak")}</strong>
      </div>
    `;
    return div;
  }

  if (w.type === "review") {
    const div = document.createElement("div");
    div.className = "connect-box";
    div.innerHTML = `
      <div style="font-size:12px;opacity:0.8;">${escapeHtml(w.data.status || "Not connected yet.")}</div>
      <button type="button" class="connect-btn">Connect</button>
    `;
    div.querySelector(".connect-btn").addEventListener("click", () => {
      w.data.status = "Connected (local preview)";
      saveState();
      renderWidgets();
    });
    return div;
  }

  return null;
}

function openWidgetInspector(widgetId, anchorX, anchorY) {
  activeInspectorWidgetId = widgetId;
  const w = currentModeObj().widgets.find((item) => item.id === widgetId);
  const inspector = document.getElementById("widget-inspector");
  if (!w || !inspector) return;

  inspector.style.left = `${Math.min(anchorX, window.innerWidth - 268)}px`;
  inspector.style.top = `${Math.min(anchorY, window.innerHeight - 280)}px`;
  inspector.classList.remove("hidden");

  document.querySelectorAll("#inspector-sizes button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === w.size);
    btn.onclick = () => {
      const preset = SIZE_PRESETS[btn.dataset.size];
      if (!preset) return;
      w.size = btn.dataset.size;
      w.w = preset.w;
      w.h = preset.h;
      saveState();
      renderWidgets();
      openWidgetInspector(widgetId, anchorX, anchorY);
    };
  });

  document.querySelectorAll("#inspector-surfaces button").forEach((btn) => {
    const currentSurface = w.surface || "glass";
    btn.classList.toggle("active", btn.dataset.surface === currentSurface);
    btn.onclick = () => {
      w.surface = btn.dataset.surface;
      w.theme = btn.dataset.surface === "dark" ? "dark" : "light";
      saveState();
      renderWidgets();
      openWidgetInspector(widgetId, anchorX, anchorY);
    };
  });

  const accWrap = document.getElementById("inspector-accounts-wrap");
  const accArea = document.getElementById("inspector-accounts");
  if (w.type === "accounts") {
    accWrap.style.display = "block";
    accArea.value = (w.data.accounts || []).join("\n");
    accArea.oninput = () => {
      w.data.accounts = accArea.value
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      saveState();
      renderWidgets();
    };
  } else {
    accWrap.style.display = "none";
  }

  const removeBtn = document.getElementById("inspector-remove-btn");
  if (removeBtn) {
    removeBtn.onclick = () => {
      removeWidget(widgetId);
      inspector.classList.add("hidden");
    };
  }
}

document.addEventListener("click", (e) => {
  const inspector = document.getElementById("widget-inspector");
  if (inspector && !inspector.contains(e.target) && !e.target.closest(".widget-mini-btn")) {
    inspector.classList.add("hidden");
  }
});

function renderWidgets() {
  const canvasEl = document.getElementById("widget-canvas");
  canvasEl.innerHTML = "";
  const { widgets } = currentModeObj();

  widgets.forEach((w) => {
    const card = document.createElement("article");
    card.className = `widget-card widget-theme-${w.theme || "light"} widget-surface-${w.surface || "glass"}`;
    card.dataset.id = w.id;
    card.style.left = `${w.x}px`;
    card.style.top = `${w.y}px`;
    card.style.width = `${w.w}px`;
    card.style.height = `${w.h}px`;

    const header = document.createElement("div");
    header.className = "widget-header";
    header.innerHTML = `
      <div class="widget-title">${escapeHtml(w.title)}</div>
      <div class="widget-controls">
        <button class="widget-mini-btn" data-act="size" title="Widget Inspector (${w.size || "custom"})">⤢</button>
        <button class="widget-mini-btn" data-act="theme" title="Switch Card Theme">◐</button>
        <button class="widget-mini-btn" data-act="remove" title="Remove Widget">✕</button>
      </div>
    `;

    header.querySelectorAll(".widget-mini-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const act = btn.dataset.act;
        if (act === "remove") {
          removeWidget(w.id);
        } else if (act === "size") {
          openWidgetInspector(w.id, e.clientX, e.clientY);
        } else if (act === "theme") {
          cycleWidgetTheme(w.id);
        }
      });
    });

    card.appendChild(header);
    card.appendChild(renderExtendedWidgetBody(w) || buildWidgetBody(w));

    const resizer = document.createElement("div");
    resizer.className = "widget-resizer";
    card.appendChild(resizer);

    card.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openContextMenu(e.clientX, e.clientY, { kind: "widget", id: w.id });
    });

    enableWidgetDrag(card, header, w);
    enableWidgetResize(card, resizer, w);
    canvasEl.appendChild(card);
  });
}

function buildWidgetBody(w) {
  const wrap = document.createElement("div");
  wrap.style.flex = "1";
  wrap.style.display = "flex";
  wrap.style.flexDirection = "column";
  wrap.style.minHeight = "0";

  if (w.type === "todo") {
    const list = document.createElement("div");
    list.className = "todo-list";
    (w.data.items || []).forEach((item) => {
      const row = document.createElement("div");
      row.className = `todo-item ${item.done ? "done" : ""}`;
      row.innerHTML = `
        <input type="checkbox" ${item.done ? "checked" : ""} />
        <span>${escapeHtml(item.text)}</span>
        <button class="todo-del" title="Delete">✕</button>
      `;
      row.querySelector("input").addEventListener("change", (e) => {
        item.done = e.target.checked;
        saveState();
        renderWidgets();
      });
      row.querySelector(".todo-del").addEventListener("click", () => {
        w.data.items = w.data.items.filter((i) => i.id !== item.id);
        saveState();
        renderWidgets();
      });
      list.appendChild(row);
    });

    const addRow = document.createElement("form");
    addRow.className = "todo-add-row";
    addRow.innerHTML = `<input type="text" placeholder="+ Add task..." />`;
    addRow.addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = addRow.querySelector("input");
      const val = inp.value.trim();
      if (!val) return;
      w.data.items = w.data.items || [];
      w.data.items.push({ id: "t_" + Date.now(), text: val, done: false });
      saveState();
      renderWidgets();
    });

    wrap.appendChild(list);
    wrap.appendChild(addRow);
    return wrap;
  }

  if (w.type === "note") {
    const ta = document.createElement("textarea");
    ta.className = "note-area";
    ta.placeholder = "Type a quick note...";
    ta.value = w.data.text || "";
    ta.addEventListener("input", () => {
      w.data.text = ta.value;
      saveState();
    });
    wrap.appendChild(ta);
    return wrap;
  }

  if (w.type === "folder") {
    const grid = document.createElement("div");
    grid.className = "folder-grid";
    (w.data.apps || []).forEach((app) => {
      const a = document.createElement("a");
      a.className = "folder-app";
      a.href = app.url;
      a.innerHTML = `<img src="${getFavicon(app.url)}" alt="" /><span>${escapeHtml(app.title)}</span>`;
      grid.appendChild(a);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  if (w.type === "clock") {
    const body = document.createElement("div");
    body.className = "world-clock-body";
    const now = new Date();
    const zones = w.data.zones || [
      { label: "Local", tz: Intl.DateTimeFormat().resolvedOptions().timeZone },
      { label: "UTC", tz: "UTC" }
    ];
    const mainTime = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    body.innerHTML = `
      <div class="wc-big">${mainTime}</div>
      <div>
        ${zones
          .map((z) => {
            let zt = "";
            try {
              zt = now.toLocaleTimeString([], { timeZone: z.tz, hour: "2-digit", minute: "2-digit" });
            } catch {
              zt = mainTime;
            }
            return `<div class="wc-row"><span>${escapeHtml(z.label)}</span><strong>${zt}</strong></div>`;
          })
          .join("")}
      </div>
    `;
    wrap.appendChild(body);
    return wrap;
  }

  if (w.type === "gmail") {
    const body = document.createElement("div");
    body.className = "gmail-widget-body";
    const email = state.gmailEmail || "Not linked (click Settings)";
    body.innerHTML = `
      <div style="font-size:12px; opacity:0.85; word-break:break-all;">
        Signed in: <strong>${escapeHtml(email)}</strong>
      </div>
      <div class="gmail-cta-row">
        <a class="gmail-btn" href="${getGmailUrl()}">Inbox</a>
        <a class="gmail-btn secondary" href="https://mail.google.com/mail/?view=cm&fs=1">Compose</a>
      </div>
    `;
    wrap.appendChild(body);
    return wrap;
  }

  if (w.type === "media") {
    const strip = document.createElement("div");
    strip.className = "media-strip";
    (w.data.items || []).forEach((m) => {
      const a = document.createElement("a");
      a.className = "media-item";
      a.href = m.url || "https://www.youtube.com";
      a.innerHTML = `
        <img class="media-thumb" src="${getFavicon(m.url || "https://netflix.com")}" alt="" />
        <div class="media-meta">
          <div class="media-service">${escapeHtml(m.service || "Watch")}</div>
          <div class="media-title">${escapeHtml(m.title)}</div>
          <div class="media-ep">${escapeHtml(m.ep || "Continue")}</div>
          <div class="media-progress"><span style="width:${m.progress || 50}%"></span></div>
        </div>
      `;
      strip.appendChild(a);
    });
    wrap.appendChild(strip);
    return wrap;
  }

  if (w.type === "web-embed") {
    const iframe = document.createElement("iframe");
    iframe.className = "embed-frame";
    iframe.src = w.data.url || "about:blank";
    iframe.setAttribute("loading", "lazy");
    wrap.appendChild(iframe);
    return wrap;
  }

  if (w.type === "html-snippet") {
    const iframe = document.createElement("iframe");
    iframe.className = "embed-frame";
    iframe.sandbox = "allow-scripts allow-same-origin allow-forms allow-popups";
    iframe.srcdoc = w.data.html || "<p style='font-family:sans-serif;padding:8px'>Empty Widget</p>";
    wrap.appendChild(iframe);
    return wrap;
  }

  return wrap;
}

function enableWidgetDrag(card, handle, widgetObj) {
  handle.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;
    e.preventDefault();
    card.classList.add("dragging");
    const startX = e.clientX - widgetObj.x;
    const startY = e.clientY - widgetObj.y;
    const snap = currentModeObj().settings.gridSnap;

    const onMove = (ev) => {
      let nx = ev.clientX - startX;
      let ny = ev.clientY - startY;
      if (snap) {
        nx = Math.round(nx / 20) * 20;
        ny = Math.round(ny / 20) * 20;
      }
      nx = Math.max(8, Math.min(window.innerWidth - widgetObj.w - 8, nx));
      ny = Math.max(58, Math.min(window.innerHeight - widgetObj.h - 78, ny));
      widgetObj.x = nx;
      widgetObj.y = ny;
      card.style.left = `${nx}px`;
      card.style.top = `${ny}px`;
    };

    const onUp = () => {
      card.classList.remove("dragging");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      saveState();
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });
}

function enableWidgetResize(card, resizer, widgetObj) {
  resizer.addEventListener("mousedown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = widgetObj.w;
    const startH = widgetObj.h;
    const snap = currentModeObj().settings.gridSnap;

    const onMove = (ev) => {
      let nw = startW + (ev.clientX - startX);
      let nh = startH + (ev.clientY - startY);
      if (snap) {
        nw = Math.round(nw / 20) * 20;
        nh = Math.round(nh / 20) * 20;
      }
      nw = Math.max(170, Math.min(920, nw));
      nh = Math.max(100, Math.min(620, nh));
      widgetObj.w = nw;
      widgetObj.h = nh;
      widgetObj.size = "custom";
      card.style.width = `${nw}px`;
      card.style.height = `${nh}px`;
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      saveState();
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });
}

function cycleWidgetSize(id) {
  const keys = Object.keys(SIZE_PRESETS);
  const w = currentModeObj().widgets.find((item) => item.id === id);
  if (!w) return;
  const nextKey = keys[(keys.indexOf(w.size) + 1) % keys.length];
  w.size = nextKey;
  w.w = SIZE_PRESETS[nextKey].w;
  w.h = SIZE_PRESETS[nextKey].h;
  saveState();
  renderWidgets();
}

function cycleWidgetTheme(id) {
  const surfaces = ["glass", "dark", "clear"];
  const w = currentModeObj().widgets.find((item) => item.id === id);
  if (!w) return;
  const nextSurface = surfaces[(surfaces.indexOf(w.surface || "glass") + 1) % surfaces.length];
  w.surface = nextSurface;
  w.theme = nextSurface === "dark" ? "dark" : "light";
  saveState();
  renderWidgets();
}

function removeWidget(id) {
  currentModeObj().widgets = currentModeObj().widgets.filter((item) => item.id !== id);
  saveState();
  renderWidgets();
}

/* ==========================================================================
   Floating Dock (Auto Title/Favicon on URL Paste + Drag-to-Reorder)
   ========================================================================== */
function renderDock() {
  const dockEl = document.getElementById("app-dock");
  dockEl.innerHTML = "";
  const { dock } = currentModeObj();

  dock.forEach((app, index) => {
    const a = document.createElement("a");
    a.className = "dock-item";
    a.href = app.url;
    a.dataset.title = app.title;
    a.draggable = true;
    a.innerHTML = `<img src="${getFavicon(app.url)}" alt="${escapeHtml(app.title)}" />`;

    a.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", String(index));
    });
    a.addEventListener("dragover", (e) => e.preventDefault());
    a.addEventListener("drop", (e) => {
      e.preventDefault();
      const fromIdx = Number(e.dataTransfer.getData("text/plain"));
      if (Number.isNaN(fromIdx) || fromIdx === index) return;
      const [moved] = dock.splice(fromIdx, 1);
      dock.splice(index, 0, moved);
      saveState();
      renderDock();
    });

    a.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openContextMenu(e.clientX, e.clientY, { kind: "dock", id: app.id });
    });

    dockEl.appendChild(a);
  });

  const divider = document.createElement("div");
  divider.className = "dock-divider";
  dockEl.appendChild(divider);

  const addBtn = document.createElement("button");
  addBtn.className = "dock-item dock-add-btn";
  addBtn.dataset.title = "Add App";
  addBtn.textContent = "+";
  addBtn.addEventListener("click", () => openDockModal(null));
  dockEl.appendChild(addBtn);
}

function inferTitleFromUrl(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const base = host.split(".")[0];
    return base.charAt(0).toUpperCase() + base.slice(1);
  } catch {
    return "Web App";
  }
}

function openDockModal(appId) {
  editingDockId = appId;
  const modal = document.getElementById("dock-modal");
  const titleEl = document.getElementById("dock-modal-title");
  const urlInp = document.getElementById("dock-app-url");
  const nameInp = document.getElementById("dock-app-title");

  if (appId) {
    const existing = currentModeObj().dock.find((d) => d.id === appId);
    titleEl.textContent = "Edit Dock App";
    urlInp.value = existing ? existing.url : "";
    nameInp.value = existing ? existing.title : "";
  } else {
    titleEl.textContent = "Add App to Dock";
    urlInp.value = "";
    nameInp.value = "";
  }
  modal.showModal();
}

document.getElementById("dock-app-url").addEventListener("input", (e) => {
  const val = e.target.value.trim();
  const nameInp = document.getElementById("dock-app-title");
  if (val && !nameInp.dataset.manual) {
    const normalized = /^https?:\/\//i.test(val) ? val : `https://${val}`;
    nameInp.value = inferTitleFromUrl(normalized);
  }
});

document.getElementById("btn-save-dock-app").addEventListener("click", () => {
  let url = document.getElementById("dock-app-url").value.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  const title = document.getElementById("dock-app-title").value.trim() || inferTitleFromUrl(url);

  const dock = currentModeObj().dock;
  if (editingDockId) {
    const item = dock.find((d) => d.id === editingDockId);
    if (item) {
      item.url = url;
      item.title = title;
    }
  } else {
    dock.push({ id: "d_" + Date.now(), title, url });
  }
  saveState();
  renderDock();
  document.getElementById("dock-modal").close();
});

/* ==========================================================================
   Context Menu Actions
   ========================================================================== */
function openContextMenu(x, y, target) {
  contextTarget = target;
  const menu = document.getElementById("context-menu");
  const resizeBtn = document.getElementById("ctx-resize-btn");
  resizeBtn.style.display = target.kind === "widget" ? "block" : "none";
  menu.style.left = `${Math.min(x, window.innerWidth - 170)}px`;
  menu.style.top = `${Math.min(y, window.innerHeight - 130)}px`;
  menu.classList.remove("hidden");
}

window.addEventListener("click", () => {
  document.getElementById("context-menu").classList.add("hidden");
});

document.getElementById("context-menu").addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action || !contextTarget) return;

  if (contextTarget.kind === "dock") {
    if (action === "edit") openDockModal(contextTarget.id);
    if (action === "delete") {
      currentModeObj().dock = currentModeObj().dock.filter((d) => d.id !== contextTarget.id);
      saveState();
      renderDock();
    }
  } else if (contextTarget.kind === "widget") {
    if (action === "resize") cycleWidgetSize(contextTarget.id);
    if (action === "delete") removeWidget(contextTarget.id);
    if (action === "edit") {
      const w = currentModeObj().widgets.find((item) => item.id === contextTarget.id);
      if (w) {
        const nextTitle = prompt("Rename widget:", w.title);
        if (nextTitle !== null && nextTitle.trim()) {
          w.title = nextTitle.trim();
          saveState();
          renderWidgets();
        }
      }
    }
  }
});

/* ==========================================================================
   Smart Search Bar
   ========================================================================== */
document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("search-input").value.trim();
  if (!q) return;

  const shortcuts = {
    "@gmail": getGmailUrl(),
    "@yt": "https://www.youtube.com",
    "@gh": "https://github.com",
    "@drive": "https://drive.google.com",
    "@netflix": "https://www.netflix.com"
  };
  if (shortcuts[q.toLowerCase()]) {
    window.location.href = shortcuts[q.toLowerCase()];
    return;
  }

  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/i.test(q) && !q.includes(" ")) {
    window.location.href = /^https?:\/\//i.test(q) ? q : `https://${q}`;
    return;
  }

  window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
});

/* ==========================================================================
   Mode Switching (Work vs Chill) & Modals
   ========================================================================== */
function switchMode(mode) {
  state.activeMode = mode;
  saveState();
  document.body.dataset.mode = mode;

  document.getElementById("btn-mode-work").classList.toggle("active", mode === "work");
  document.getElementById("btn-mode-chill").classList.toggle("active", mode === "chill");

  const { settings } = currentModeObj();
  document.getElementById("search-wrap").style.display = settings.showSearch ? "block" : "none";

  updateClock();
  applyWallpaper();
  renderWidgets();
  renderDock();
}

document.getElementById("btn-mode-work").addEventListener("click", () => switchMode("work"));
document.getElementById("btn-mode-chill").addEventListener("click", () => switchMode("chill"));

document.getElementById("gmail-pill").addEventListener("click", () => {
  window.location.href = getGmailUrl();
});

document.getElementById("btn-theme-toggle")?.addEventListener("click", () => {
  const next = document.body.dataset.chromeTheme === "light" ? "dark" : "light";
  document.body.dataset.chromeTheme = next;
});

/* Settings Modal */
document.getElementById("btn-settings").addEventListener("click", () => {
  const { settings } = currentModeObj();
  document.getElementById("settings-mode-label").textContent =
    state.activeMode === "work" ? "Work" : "Chill";
  document.getElementById("set-bg-type").value = settings.bgType;
  document.getElementById("set-bg-url").value = settings.bgUrl || "";
  document.getElementById("set-parallax").value = settings.parallax;
  document.getElementById("set-dim").value = settings.dim;
  document.getElementById("set-clock-format").value = settings.clockFormat;
  document.getElementById("set-clock-size").value = settings.clockSize;
  document.getElementById("set-clock-opacity").value = settings.clockOpacity;
  document.getElementById("set-show-search").checked = settings.showSearch;
  document.getElementById("set-grid-snap").checked = settings.gridSnap;
  document.getElementById("set-gmail-email").value = state.gmailEmail || "";
  toggleBgInputs();
  document.getElementById("settings-modal").showModal();
});

function toggleBgInputs() {
  const type = document.getElementById("set-bg-type").value;
  document.getElementById("group-video-file").style.display = type === "video-file" ? "flex" : "none";
  document.getElementById("group-bg-url").style.display =
    type === "video-url" || type === "image-url" ? "flex" : "none";
}
document.getElementById("set-bg-type").addEventListener("change", toggleBgInputs);

document.getElementById("btn-save-settings").addEventListener("click", async () => {
  const { settings } = currentModeObj();
  settings.bgType = document.getElementById("set-bg-type").value;
  settings.bgUrl = document.getElementById("set-bg-url").value.trim();
  settings.parallax = Number(document.getElementById("set-parallax").value);
  settings.dim = Number(document.getElementById("set-dim").value);
  settings.clockFormat = document.getElementById("set-clock-format").value;
  settings.clockSize = Number(document.getElementById("set-clock-size").value);
  settings.clockOpacity = Number(document.getElementById("set-clock-opacity").value);
  settings.showSearch = document.getElementById("set-show-search").checked;
  settings.gridSnap = document.getElementById("set-grid-snap").checked;

  state.gmailEmail = document.getElementById("set-gmail-email").value.trim();

  const fileInput = document.getElementById("set-video-file");
  if (settings.bgType === "video-file" && fileInput.files && fileInput.files[0]) {
    await saveVideoBlob(state.activeMode, fileInput.files[0]);
  }

  saveState();
  renderGmailBadge();
  switchMode(state.activeMode);
  document.getElementById("settings-modal").close();
});

document.getElementById("btn-reset-mode").addEventListener("click", () => {
  const defaults = createDefaultState();
  state.modes[state.activeMode] = defaults.modes[state.activeMode];
  if (state.activeMode === "work") {
    state.modes.work.widgets = buildWorkReferenceWidgets(state.gmailEmail);
  }
  saveState();
  switchMode(state.activeMode);
  document.getElementById("settings-modal").close();
});

/* Add Widget Modal (Built-in + Internet Embeds) */
document.getElementById("btn-add-widget").addEventListener("click", () => {
  document.getElementById("add-widget-mode-label").textContent =
    state.activeMode === "work" ? "Work" : "Chill";
  document.getElementById("new-widget-title").value = "";
  document.getElementById("new-widget-url").value = "";
  document.getElementById("new-widget-html").value = "";
  toggleNewWidgetFields();
  document.getElementById("add-widget-modal").showModal();
});

function toggleNewWidgetFields() {
  const t = document.getElementById("new-widget-type").value;
  document.getElementById("group-web-url").classList.toggle("hidden", t !== "web-embed");
  document.getElementById("group-html-code").classList.toggle("hidden", t !== "html-snippet");
}
document.getElementById("new-widget-type").addEventListener("change", toggleNewWidgetFields);

document.getElementById("btn-create-widget").addEventListener("click", () => {
  const rawType = document.getElementById("new-widget-type").value;
  const sizeKey = document.getElementById("new-widget-size").value;
  const preset = SIZE_PRESETS[sizeKey] || SIZE_PRESETS["1x1"];
  const titleInput = document.getElementById("new-widget-title").value.trim();

  let type = rawType;
  let theme = state.activeMode === "chill" ? "glass-chill" : "light";
  let surface = state.activeMode === "chill" ? "clear" : "glass";
  let data = {};

  if (rawType === "note-yellow") {
    type = "note";
    theme = "yellow";
    surface = "glass";
    data = { text: "" };
  } else if (rawType === "note-green") {
    type = "note";
    theme = "green";
    surface = "glass";
    data = { text: "" };
  } else if (rawType === "todo") {
    theme = "light";
    data = { items: [{ id: "t_" + Date.now(), text: "New task", done: false }] };
  } else if (rawType === "folder") {
    data = {
      apps: [
        { title: "YouTube", url: "https://youtube.com" },
        { title: "Gmail", url: "https://mail.google.com" },
        { title: "GitHub", url: "https://github.com" },
        { title: "Drive", url: "https://drive.google.com" }
      ]
    };
  } else if (rawType === "clock") {
    data = {
      zones: [
        { label: "New Delhi", tz: "Asia/Kolkata" },
        { label: "Tokyo", tz: "Asia/Tokyo" }
      ]
    };
  } else if (rawType === "media") {
    data = {
      items: [
        { service: "YouTube", title: "Watch Later", ep: "Queue", progress: 40, url: "https://youtube.com" }
      ]
    };
  } else if (rawType === "web-embed") {
    let url = document.getElementById("new-widget-url").value.trim();
    if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
    data = { url };
  } else if (rawType === "html-snippet") {
    data = { html: document.getElementById("new-widget-html").value };
  }

  currentModeObj().widgets.push({
    id: "w_" + Date.now(),
    type,
    title: titleInput || rawType.toUpperCase(),
    theme,
    surface,
    size: sizeKey,
    x: 120 + Math.round(Math.random() * 80),
    y: 120 + Math.round(Math.random() * 60),
    w: preset.w,
    h: preset.h,
    data
  });

  saveState();
  renderWidgets();
  document.getElementById("add-widget-modal").close();
});

/* Close Modal Buttons */
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).close();
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Boot */
initGmailAccount();
switchMode(state.activeMode);