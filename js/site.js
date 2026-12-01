/* Общие функции страниц: пути, тема, побег HTML, метки. */
(function (global) {
  var root = typeof global.TRAINER_ROOT === "string" ? global.TRAINER_ROOT : "";

  function url(path) {
    if (!path) return root || "./";
    return root + path.replace(/^\//, "");
  }

  function absUrl(path) {
    var a = document.createElement("a");
    a.href = url(path);
    return a.href;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function $(id) {
    return document.getElementById(id);
  }

  function config() {
    return global.TRAINER_CONFIG || {};
  }

  function isConfigured() {
    var c = config();
    var u = String(c.supabaseUrl || "");
    var k = String(c.supabaseAnonKey || "");
    if (!u || !k) return false;
    if (u.indexOf("ВСТАВЬТЕ") !== -1 || k.indexOf("ВСТАВЬТЕ") !== -1) return false;
    if (u.indexOf("http") !== 0) return false;
    return true;
  }

  var LEVEL_LABEL = { easy: "лёгкая", medium: "средняя", hard: "сложная" };
  var LEVEL_PLURAL = { easy: "лёгкие", medium: "средние", hard: "сложные" };
  var STATUS_LABEL = {
    not_started: "не начата",
    attempted: "есть попытки",
    solved: "решена"
  };

  function showFlash(box, text, kind) {
    if (!box) return;
    box.innerHTML = "";
    if (!text) return;
    var ul = document.createElement("ul");
    ul.className = "flashes";
    var li = document.createElement("li");
    li.className = kind || "error";
    li.textContent = text;
    ul.appendChild(li);
    box.appendChild(ul);
  }

  function formatWhen(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    var fmt = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Europe/Berlin",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    return fmt.format(d);
  }

  function initTheme() {
    var key = "csharp-trainer-theme";
    var doc = document.documentElement;
    var btn = $("theme-toggle");

    function label(theme) {
      return theme === "dark" ? "Светлая тема" : "Тёмная тема";
    }
    function apply(theme) {
      doc.setAttribute("data-theme", theme);
      if (btn) btn.textContent = label(theme);
      try { localStorage.setItem(key, theme); } catch (e) {}
      document.querySelectorAll(".CodeMirror").forEach(function (cmEl) {
        if (cmEl.CodeMirror) {
          cmEl.CodeMirror.setOption("theme", theme === "dark" ? "default" : "neat");
        }
      });
    }
    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    if (saved === "dark" || saved === "light") apply(saved);
    else if (btn) btn.textContent = label(doc.getAttribute("data-theme") || "light");
    if (btn) {
      btn.addEventListener("click", function () {
        apply(doc.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
  }

  function renderNav(user) {
    var guest = $("nav-guest");
    var authed = $("nav-authed");
    var nameEl = $("nav-name");
    if (!guest && !authed) return;
    if (user) {
      if (guest) guest.hidden = true;
      if (authed) authed.hidden = false;
      if (nameEl) nameEl.textContent = user.displayName || user.email || "Профиль";
    } else {
      if (guest) guest.hidden = false;
      if (authed) authed.hidden = true;
    }
  }

  function showConfigBanner() {
    var host = $("config-banner");
    if (!host || isConfigured()) return;
    host.hidden = false;
    host.className = "config-banner";
    host.textContent = "Сайт ещё не подключён к Supabase: в файле config.js стоят подсказки вместо адреса проекта и ключа. Теорию, задачи и справочник можно смотреть и без этого; сохранение прогресса и вход заработают после настройки.";
  }

  global.Trainer = {
    root: root,
    url: url,
    absUrl: absUrl,
    esc: esc,
    $: $,
    config: config,
    isConfigured: isConfigured,
    LEVEL_LABEL: LEVEL_LABEL,
    LEVEL_PLURAL: LEVEL_PLURAL,
    STATUS_LABEL: STATUS_LABEL,
    showFlash: showFlash,
    formatWhen: formatWhen,
    initTheme: initTheme,
    renderNav: renderNav,
    showConfigBanner: showConfigBanner
  };

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    showConfigBanner();
  });
})(window);
