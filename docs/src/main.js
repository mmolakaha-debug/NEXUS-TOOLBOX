import { loadState, saveState } from "./storage.js";
import "./enhancements.js";

const state = loadState();
let activePage = "overview";
let toastTimer;

const icons = {
  overview: "◫", save: "↗", text: "T", media: "▧", dev: "{ }", network: "⌁", vault: "◈", settings: "⚙",
};

const navItems = [
  { id: "overview", label: "نمای کلی", group: "فضای کاری" },
  { id: "save", label: "ذخیره سریع", group: "فضای کاری", tag: "فعال" },
  { id: "text", label: "آزمایشگاه متن", group: "ابزارها" },
  { id: "media", label: "آزمایشگاه تصویر", group: "ابزارها" },
  { id: "dev", label: "ابزار توسعه‌دهنده", group: "ابزارها" },
  { id: "network", label: "آزمایشگاه شبکه", group: "ابزارها" },
  { id: "vault", label: "گاوصندوق خصوصی", group: "شخصی" },
  { id: "settings", label: "تنظیمات", group: "شخصی" },
];

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[char]);
}

function toast(message, type = "success") {
  const node = document.querySelector("#toast");
  if (!node) return;
  node.textContent = message;
  node.dataset.type = type;
  node.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("visible"), 2600);
}

function setPage(page) {
  activePage = page;
  render();
}

function shell(content) {
  const groups = [...new Set(navItems.map((item) => item.group))];
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" href="#" data-page="overview" aria-label="صفحه اصلی NEXUS">
          <span class="brand-mark">N</span><span class="brand-copy"><b>NEXUS</b><small>TOOLBOX / WORKSPACE</small></span>
        </a>
        <div class="side-caption">منوی اصلی</div>
        ${groups.map((group) => `
          <div class="nav-group">
            <div class="nav-group-title">${group}</div>
            ${navItems.filter((item) => item.group === group).map((item) => `
              <button class="nav-item ${activePage === item.id ? "active" : ""}" data-page="${item.id}">
                <span class="nav-icon">${icons[item.id]}</span><span>${item.label}</span>
                ${item.soon ? '<span class="nav-soon">به‌زودی</span>' : ""}
                ${item.tag ? '<span class="nav-dot"></span>' : ""}
              </button>`).join("")}
          </div>`).join("")}
        <div class="sidebar-bottom">
          <div class="local-status"><span class="status-light"></span><span><b>حالت محلی فعال</b><small>اطلاعات روی همین دستگاه</small></span></div>
          <div class="version">NEXUS TOOLBOX <span>v0.1.0</span></div>
        </div>
      </aside>
      <main class="main-area">
        <header class="topbar">
          <div class="mobile-brand"><span class="brand-mark">N</span><b>NEXUS</b></div>
          <div class="breadcrumb"><span>فضای کاری</span><i>/</i><b>${navItems.find((item) => item.id === activePage)?.label || "نمای کلی"}</b></div>
          <div class="top-actions">
            <button class="icon-button" id="global-search" title="جستجو">⌕</button>
            <button class="profile-chip"><span class="avatar">N</span><span>فضای شخصی</span><span class="chevron">⌄</span></button>
          </div>
        </header>
        <div class="page-content">${content}</div>
        <footer class="footer"><span>ساخته‌شده برای کارهای روزمره‌ی دیجیتال.</span><span>LOCAL-FIRST <i>•</i> NEXUS</span></footer>
      </main>
    </div>
    <div id="toast" class="toast" role="status" aria-live="polite"></div>
    <div id="modal-root"></div>`;
}

function pageHeader(eyebrow, title, description, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}

function overviewPage() {
  const cards = [
    ["save", "ذخیره سریع", "لینک‌ها و یادداشت‌های مهمت را یک‌جا نگه دار.", "↗", "blue", "ورود به ابزار"],
    ["text", "آزمایشگاه متن", "پاک‌سازی، شمارش و تبدیل متن با چند کلیک.", "T", "violet", "شروع کار"],
    ["media", "آزمایشگاه تصویر", "تغییر اندازه و فشرده‌سازی تصاویر در مرورگر.", "▧", "cyan", "باز کردن"],
    ["dev", "ابزار توسعه‌دهنده", "ابزارهای کوچک و کاربردی برای برنامه‌نویس‌ها.", "{ }", "pink", "مشاهده ابزارها"],
  ];
  return `
    <section class="welcome-panel">
      <div class="welcome-glow"></div><div class="welcome-content">
        <div class="eyebrow"><span class="live-pulse"></span> فضای کاری شخصی تو</div>
        <h1>سلام، خوش اومدی به <span>NEXUS.</span></h1>
        <p>ابزارهای روزمره‌ات، یک‌جا و مرتب. از همین‌جا شروع کن.</p>
        <button class="primary-button" data-page="save">＋ ذخیره‌ی اولین مورد <span>←</span></button>
      </div>
      <div class="welcome-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit-core">N</div><span class="orbit-chip chip-one">TOOLS</span><span class="orbit-chip chip-two">FOCUS</span><span class="orbit-chip chip-three">CREATE</span></div>
      <div class="welcome-index">01 <span>/</span> 04</div>
    </section>
    <div class="section-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h2>ابزارهای تو</h2></div><span class="section-note">چهار ابزار آماده‌ی استفاده</span></div>
    <div class="tool-grid">${cards.map(([id, title, desc, symbol, color, action]) => `
      <button class="tool-card" data-page="${id}">
        <span class="tool-card-top"><span class="tool-symbol ${color}">${symbol}</span><span class="card-arrow">↗</span></span>
        <span class="tool-title">${title}</span><span class="tool-desc">${desc}</span>
        <span class="tool-link">${action} <b>←</b></span>
      </button>`).join("")}</div>
    <div class="bottom-grid">
      <section class="panel recent-panel"><div class="panel-heading"><div><span class="eyebrow">QUICK ACCESS</span><h3>آخرین ذخیره‌ها</h3></div><button class="text-button" data-page="save">مشاهده همه ←</button></div>
        ${state.links.length ? state.links.slice(0, 3).map(linkRow).join("") : '<div class="empty-state"><span class="empty-icon">↗</span><b>هنوز چیزی ذخیره نکردی</b><small>لینک یا یادداشت اولت رو اینجا نگه دار.</small><button class="secondary-button" data-page="save">رفتن به ذخیره سریع</button></div>'}
      </section>
      <section class="panel status-panel"><div class="panel-heading"><div><span class="eyebrow">SYSTEM STATUS</span><h3>وضعیت فضای کاری</h3></div><span class="status-pill"><i></i> پایدار</span></div>
        <div class="status-row"><span>ذخیره‌سازی</span><b>محلی روی دستگاه</b></div><div class="status-row"><span>اتصال ابری</span><b class="muted-value">در نسخه‌های بعدی</b></div><div class="status-row"><span>نسخه برنامه</span><b>0.1.0 / Foundation</b></div>
        <div class="privacy-note"><span>◈</span><p>اطلاعات این نسخه در مرورگر خودت ذخیره می‌شود و به سرور ارسال نمی‌شود.</p></div>
      </section>
    </div>`;
}

function linkRow(item) {
  const detail = item.url ? escapeHTML(item.url) : "یادداشت";
  return `<div class="saved-row"><span class="saved-icon">${item.url ? "↗" : "T"}</span><div class="saved-info"><b>${escapeHTML(item.title)}</b><small>${detail}</small></div><button class="row-delete" data-delete="${item.id}" title="حذف">×</button></div>`;
}

function savePage() {
  return `
    ${pageHeader("QUICK SAVE / 01", "ذخیره سریع", "چیزهایی که نمی‌خوای گم بشن؛ لینک، متن یا یادداشت.")}
    <div class="save-layout">
      <section class="panel form-panel"><div class="panel-heading"><div><span class="eyebrow">NEW ITEM</span><h3>یک مورد جدید ذخیره کن</h3></div><span class="panel-icon">＋</span></div>
        <form id="save-form" class="stack-form">
          <label>عنوان <input name="title" maxlength="100" placeholder="مثلاً مقاله‌ای که بعداً می‌خوام بخونم" required /></label>
          <label>لینک <input name="url" type="url" placeholder="https://example.com (اختیاری)" /></label>
          <label>یادداشت <textarea name="note" rows="4" maxlength="1500" placeholder="چیزی هست که می‌خوای همراهش نگه داری؟"></textarea></label>
          <button class="primary-button" type="submit">ذخیره در فضای شخصی <span>←</span></button>
        </form>
      </section>
      <section class="panel list-panel"><div class="panel-heading"><div><span class="eyebrow">YOUR COLLECTION</span><h3>موارد ذخیره‌شده <span class="count-badge">${state.links.length}</span></h3></div><input id="save-search" class="mini-search" placeholder="جستجو..." /></div>
        <div id="saved-list">${state.links.length ? state.links.map(linkRow).join("") : '<div class="empty-state"><span class="empty-icon">⌁</span><b>لیستت هنوز خالیه</b><small>اولین موردت رو از فرم کناری اضافه کن.</small></div>'}</div>
      </section>
    </div>`;
}

function textPage() {
  return `
    ${pageHeader("TEXT LAB / 02", "آزمایشگاه متن", "متنت رو تمیز کن، تبدیلش کن یا اطلاعاتش رو سریع به دست بیار.")}
    <section class="panel editor-panel"><div class="editor-toolbar"><div><span class="eyebrow">TEXT WORKSPACE</span><h3>ویرایشگر متن</h3></div><div class="toolbar-actions"><button class="secondary-button" id="clear-text">پاک کردن</button><button class="secondary-button" id="copy-text">کپی متن</button></div></div>
      <textarea id="text-input" class="large-editor" placeholder="متن خودت رو اینجا وارد کن..."></textarea>
      <div class="text-stats"><span>تعداد کلمات: <b id="word-count">۰</b></span><span>تعداد حروف: <b id="char-count">۰</b></span><span>تعداد خطوط: <b id="line-count">۰</b></span></div>
      <div class="action-grid">
        <button class="action-tile" data-text-action="trim"><b>پاک‌سازی فاصله‌ها</b><small>حذف فاصله‌های اضافه و مرتب‌سازی خطوط</small></button>
        <button class="action-tile" data-text-action="lines"><b>حذف خطوط خالی</b><small>حذف سطرهای بدون محتوا</small></button>
        <button class="action-tile" data-text-action="upper"><b>حروف بزرگ انگلیسی</b><small>تبدیل حروف لاتین به uppercase</small></button>
        <button class="action-tile" data-text-action="lower"><b>حروف کوچک انگلیسی</b><small>تبدیل حروف لاتین به lowercase</small></button>
      </div>
    </section>`;
}

function mediaPage() {
  return `
    ${pageHeader("MEDIA LAB / 03", "آزمایشگاه تصویر", "تصاویرت رو در مرورگر تغییر اندازه بده و خروجی بگیر؛ بدون آپلود روی سرور.")}
    <section class="panel media-panel"><div class="upload-zone" id="drop-zone"><input type="file" id="image-file" accept="image/png,image/jpeg,image/webp" hidden /><div class="upload-symbol">▧</div><h3>تصویرت رو اینجا بنداز</h3><p>یا برای انتخاب فایل کلیک کن</p><small>PNG، JPG و WEBP · پردازش داخل مرورگر</small><button class="secondary-button" id="choose-image">انتخاب تصویر</button></div>
      <div id="image-workspace" class="image-workspace hidden"><div class="image-preview-wrap"><img id="image-preview" alt="پیش‌نمایش تصویر انتخاب‌شده" /></div><div class="image-controls"><div class="panel-heading"><div><span class="eyebrow">IMAGE SETTINGS</span><h3 id="image-name">تصویر انتخاب‌شده</h3></div></div>
        <label>عرض خروجی (پیکسل)<input type="number" id="image-width" min="1" max="8000" /></label><label>فرمت خروجی<select id="image-format"><option value="image/webp">WEBP</option><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select></label>
        <label class="range-label">کیفیت خروجی <input type="range" id="image-quality" min="40" max="100" value="85" /><span id="quality-value">۸۵٪</span></label>
        <button class="primary-button" id="export-image">دریافت تصویر خروجی <span>↓</span></button><button class="secondary-button full-button" id="reset-image">انتخاب تصویر دیگر</button>
        <small class="privacy-hint">فایل اصلی تغییر نمی‌کند. خروجی جدید در دستگاهت ساخته می‌شود.</small>
      </div></div>
    </section>`;
}

function devPage() {
  return `
    ${pageHeader("DEV LAB / 04", "ابزار توسعه‌دهنده", "ابزارهای سبک و سریع برای کارهای روزمره‌ی کدنویسی.")}
    <div class="dev-grid">
      <section class="panel dev-tool"><div class="dev-tool-head"><span class="tool-symbol violet">{ }</span><div><h3>JSON Formatter</h3><small>مرتب‌سازی و اعتبارسنجی JSON</small></div></div><textarea id="json-input" class="code-editor" spellcheck="false" placeholder='{"name":"NEXUS","version":"0.1"}'></textarea><div class="dev-actions"><button class="primary-button small-button" id="format-json">فرمت و بررسی</button><button class="secondary-button" id="minify-json">فشرده‌سازی</button></div><div id="json-result" class="result-line" aria-live="polite">منتظر ورودی JSON</div></section>
      <section class="panel dev-tool"><div class="dev-tool-head"><span class="tool-symbol cyan">⌗</span><div><h3>UUID Generator</h3><small>ساخت شناسه تصادفی</small></div></div><div class="uuid-output" id="uuid-output">برای ساخت شناسه کلیک کن</div><button class="primary-button small-button" id="generate-uuid">ساخت UUID جدید</button><button class="secondary-button" id="copy-uuid">کپی شناسه</button></section>
      <section class="panel dev-tool"><div class="dev-tool-head"><span class="tool-symbol blue">64</span><div><h3>Base64</h3><small>کدگذاری و رمزگشایی متن UTF-8</small></div></div><textarea id="base-input" class="code-editor short-code" placeholder="متن یا رشته Base64..."></textarea><div class="dev-actions"><button class="primary-button small-button" id="encode-base">Encode</button><button class="secondary-button" id="decode-base">Decode</button></div><textarea id="base-output" class="code-editor short-code" placeholder="خروجی..." readonly></textarea></section>
      <section class="panel dev-tool"><div class="dev-tool-head"><span class="tool-symbol pink">#</span><div><h3>Color Converter</h3><small>تبدیل HEX و RGB</small></div></div><div class="color-row"><input type="color" id="color-picker" value="#5c9dff" /><input id="color-hex" value="#5c9dff" maxlength="7" /></div><div class="color-preview" id="color-preview"></div><div class="result-line" id="color-rgb">RGB(92, 157, 255)</div><button class="secondary-button" id="copy-hex">کپی HEX</button></section>
    </div>`;
}

function comingSoonPage(id) {
  const title = navItems.find((item) => item.id === id)?.label || "به‌زودی";
  return `
    ${pageHeader("IN DEVELOPMENT", title, "این بخش در نقشه راه NEXUS قرار دارد.")}
    <section class="panel coming-soon"><div class="coming-icon">✳</div><span class="eyebrow">COMING IN A FUTURE RELEASE</span><h2>این ابزار هنوز آماده نشده.</h2><p>فعلاً روی پایه‌های اصلی برنامه کار می‌کنیم تا وقتی این بخش اضافه شد، قابل‌اعتماد و درست کار کنه.</p><button class="secondary-button" data-page="overview">بازگشت به نمای کلی</button></section>`;
}

function settingsPage() {
  return `
    ${pageHeader("PREFERENCES / 05", "تنظیمات", "مدیریت اطلاعات و تنظیمات پایه‌ی فضای کاری.")}
    <section class="panel settings-panel"><div class="settings-row"><div><b>ذخیره‌سازی محلی</b><small>داده‌ها در مرورگر همین دستگاه ذخیره می‌شوند.</small></div><span class="status-pill"><i></i> فعال</span></div><div class="settings-row"><div><b>پاک‌سازی اطلاعات برنامه</b><small>تمام لینک‌ها و یادداشت‌های ذخیره‌شده حذف می‌شوند.</small></div><button class="danger-button" id="clear-data">پاک‌سازی اطلاعات</button></div><div class="settings-row"><div><b>نسخه برنامه</b><small>نسخه اولیه‌ی قابل توسعه NEXUS TOOLBOX</small></div><b class="version-value">0.1.0</b></div></section>`;
}

function render() {
  const pages = {
    overview: overviewPage,
    save: savePage,
    text: textPage,
    media: mediaPage,
    dev: devPage,
    settings: settingsPage,
  };
  const content = pages[activePage] ? pages[activePage]() : comingSoonPage(activePage);
  document.querySelector("#app").innerHTML = shell(content);
  bindCommon();
  if (activePage === "save") bindSave();
  if (activePage === "text") bindText();
  if (activePage === "media") bindMedia();
  if (activePage === "dev") bindDev();
  if (activePage === "settings") bindSettings();
  window.NexusEnhancements?.apply(activePage);
}

function bindCommon() {
  document.querySelectorAll("[data-page]").forEach((button) => button.addEventListener("click", (event) => {
    event.preventDefault();
    setPage(button.dataset.page);
  }));
  document.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => {
    state.links = state.links.filter((item) => item.id !== button.dataset.delete);
    saveState(state);
    render();
    toast("مورد حذف شد.");
  }));
  document.querySelector("#global-search")?.addEventListener("click", () => {
    setPage("save");
    setTimeout(() => document.querySelector("#save-search")?.focus(), 0);
  });
}

function bindSave() {
  document.querySelector("#save-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") || "").trim();
    const url = String(form.get("url") || "").trim();
    const note = String(form.get("note") || "").trim();
    if (!title) return toast("عنوان رو وارد کن.", "error");
    if (url) {
      try { new URL(url); } catch { return toast("آدرس لینک معتبر نیست.", "error"); }
    }
    state.links.unshift({ id: crypto.randomUUID(), title, url, note, createdAt: new Date().toISOString() });
    if (!saveState(state)) return toast("ذخیره‌سازی انجام نشد؛ فضای مرورگر رو بررسی کن.", "error");
    render();
    toast("با موفقیت ذخیره شد.");
  });
  document.querySelector("#save-search")?.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLocaleLowerCase();
    const filtered = state.links.filter((item) => `${item.title} ${item.url} ${item.note}`.toLocaleLowerCase().includes(query));
    document.querySelector("#saved-list").innerHTML = filtered.length ? filtered.map(linkRow).join("") : '<div class="empty-state"><b>نتیجه‌ای پیدا نشد</b><small>عبارت دیگری رو امتحان کن.</small></div>';
    document.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => {
      state.links = state.links.filter((item) => item.id !== button.dataset.delete);
      saveState(state); render(); toast("مورد حذف شد.");
    }));
  });
}

function bindText() {
  const input = document.querySelector("#text-input");
  const updateStats = () => {
    const value = input.value;
    const words = value.trim() ? value.trim().split(/\s+/u).length : 0;
    document.querySelector("#word-count").textContent = words.toLocaleString("fa-IR");
    document.querySelector("#char-count").textContent = value.length.toLocaleString("fa-IR");
    document.querySelector("#line-count").textContent = (value ? value.split(/\r\n|\r|\n/).length : 0).toLocaleString("fa-IR");
  };
  input.addEventListener("input", updateStats);
  document.querySelector("#clear-text").addEventListener("click", () => { input.value = ""; updateStats(); });
  document.querySelector("#copy-text").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(input.value); toast("متن کپی شد."); }
    catch { toast("دسترسی کپی در این مرورگر فعال نیست.", "error"); }
  });
  document.querySelectorAll("[data-text-action]").forEach((button) => button.addEventListener("click", () => {
    const value = input.value;
    switch (button.dataset.textAction) {
      case "trim": input.value = value.split(/\r\n|\r|\n/).map((line) => line.replace(/\s+/gu, " ").trim()).join("\n").trim(); break;
      case "lines": input.value = value.split(/\r\n|\r|\n/).filter((line) => line.trim()).join("\n"); break;
      case "upper": input.value = value.toUpperCase(); break;
      case "lower": input.value = value.toLowerCase(); break;
    }
    updateStats(); toast("تغییرات اعمال شد.");
  }));
  updateStats();
}

let selectedImage = null;
let selectedImageUrl = null;
function bindMedia() {
  const fileInput = document.querySelector("#image-file");
  const zone = document.querySelector("#drop-zone");
  const openPicker = () => fileInput.click();
  document.querySelector("#choose-image").addEventListener("click", openPicker);
  zone.addEventListener("click", (event) => { if (event.target === zone || event.target.closest(".upload-symbol, h3, p, small")) openPicker(); });
  zone.addEventListener("dragover", (event) => { event.preventDefault(); zone.classList.add("dragging"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("dragging"));
  zone.addEventListener("drop", (event) => {
    event.preventDefault(); zone.classList.remove("dragging");
    const file = event.dataTransfer.files[0];
    if (file) loadImage(file);
  });
  fileInput.addEventListener("change", () => { if (fileInput.files[0]) loadImage(fileInput.files[0]); });
  function loadImage(file) {
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) return toast("فقط PNG، JPG و WEBP پشتیبانی می‌شوند.", "error");
    if (file.size > 20 * 1024 * 1024) return toast("حجم تصویر باید کمتر از ۲۰ مگابایت باشد.", "error");
    if (selectedImageUrl) URL.revokeObjectURL(selectedImageUrl);
    selectedImage = file;
    selectedImageUrl = URL.createObjectURL(file);
    const img = document.querySelector("#image-preview");
    img.src = selectedImageUrl;
    img.onload = () => { document.querySelector("#image-width").value = img.naturalWidth; };
    document.querySelector("#image-name").textContent = file.name;
    zone.classList.add("hidden");
    document.querySelector("#image-workspace").classList.remove("hidden");
  }
  document.querySelector("#image-quality").addEventListener("input", (event) => {
    document.querySelector("#quality-value").textContent = Number(event.target.value).toLocaleString("fa-IR") + "٪";
  });
  document.querySelector("#reset-image").addEventListener("click", () => {
    if (selectedImageUrl) URL.revokeObjectURL(selectedImageUrl);
    selectedImage = null; selectedImageUrl = null;
    document.querySelector("#image-workspace").classList.add("hidden");
    zone.classList.remove("hidden"); fileInput.value = "";
  });
  document.querySelector("#export-image").addEventListener("click", async () => {
    if (!selectedImage) return;
    const img = document.querySelector("#image-preview");
    const width = Number(document.querySelector("#image-width").value);
    if (!Number.isInteger(width) || width < 1 || width > 8000) return toast("عرض تصویر باید بین ۱ تا ۸۰۰۰ پیکسل باشد.", "error");
    const height = Math.max(1, Math.round(width * img.naturalHeight / img.naturalWidth));
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return toast("امکان پردازش تصویر در این مرورگر وجود ندارد.", "error");
    context.drawImage(img, 0, 0, width, height);
    const format = document.querySelector("#image-format").value;
    const quality = Number(document.querySelector("#image-quality").value) / 100;
    canvas.toBlob((blob) => {
      if (!blob) return toast("ساخت خروجی ناموفق بود.", "error");
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      const ext = format === "image/jpeg" ? "jpg" : format.split("/")[1];
      anchor.download = `nexus-export-${Date.now()}.${ext}`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("تصویر خروجی آماده شد.");
    }, format, quality);
  });
}

function bindDev() {
  const jsonInput = document.querySelector("#json-input");
  const jsonResult = document.querySelector("#json-result");
  document.querySelector("#format-json").addEventListener("click", () => {
    try { jsonInput.value = JSON.stringify(JSON.parse(jsonInput.value), null, 2); jsonResult.textContent = "JSON معتبر است ✓"; jsonResult.className = "result-line success"; }
    catch (error) { jsonResult.textContent = "خطا: " + error.message; jsonResult.className = "result-line error"; }
  });
  document.querySelector("#minify-json").addEventListener("click", () => {
    try { jsonInput.value = JSON.stringify(JSON.parse(jsonInput.value)); jsonResult.textContent = "JSON فشرده شد ✓"; jsonResult.className = "result-line success"; }
    catch (error) { jsonResult.textContent = "خطا: " + error.message; jsonResult.className = "result-line error"; }
  });
  document.querySelector("#generate-uuid").addEventListener("click", () => { document.querySelector("#uuid-output").textContent = crypto.randomUUID(); });
  document.querySelector("#copy-uuid").addEventListener("click", () => copyValue(document.querySelector("#uuid-output").textContent));
  document.querySelector("#encode-base").addEventListener("click", () => {
    try { document.querySelector("#base-output").value = btoa(Array.from(new TextEncoder().encode(document.querySelector("#base-input").value), (byte) => String.fromCharCode(byte)).join("")); }
    catch { toast("کدگذاری انجام نشد.", "error"); }
  });
  document.querySelector("#decode-base").addEventListener("click", () => {
    try {
      const binary = atob(document.querySelector("#base-input").value.trim());
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      document.querySelector("#base-output").value = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch { toast("رشته Base64 معتبر نیست.", "error"); }
  });
  const picker = document.querySelector("#color-picker");
  const hex = document.querySelector("#color-hex");
  function updateColor(value) {
    if (!/^#[0-9a-fA-F]{6}$/.test(value)) return;
    picker.value = value; hex.value = value;
    const n = value.slice(1);
    const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
    document.querySelector("#color-preview").style.background = value;
    document.querySelector("#color-rgb").textContent = `RGB(${rgb.join(", ")})`;
  }
  picker.addEventListener("input", () => updateColor(picker.value));
  hex.addEventListener("input", () => updateColor(hex.value));
  document.querySelector("#copy-hex").addEventListener("click", () => copyValue(hex.value));
  updateColor(picker.value);
}

async function copyValue(value) {
  if (!value || value.startsWith("برای ساخت")) return toast("اول یک مقدار بساز.", "error");
  try { await navigator.clipboard.writeText(value); toast("کپی شد."); }
  catch { toast("امکان کپی در این مرورگر وجود ندارد.", "error"); }
}

function bindSettings() {
  document.querySelector("#clear-data").addEventListener("click", () => {
    if (!confirm("همه‌ی موارد ذخیره‌شده حذف شوند؟ این کار قابل بازگشت نیست.")) return;
    state.links = [];
    saveState(state);
    render();
    toast("اطلاعات محلی پاک شد.");
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const workerUrl = new URL("../service-worker.js", import.meta.url);
    navigator.serviceWorker.register(workerUrl).catch((error) => console.warn("Service worker registration failed:", error));
  });
}

render();