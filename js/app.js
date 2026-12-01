/* Поведение отдельных страниц. */
(function () {
  var T = null;

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function page() {
    var main = document.getElementById("content");
    return (main && main.getAttribute("data-page")) || "";
  }
  function slug() {
    var main = document.getElementById("content");
    return (main && main.getAttribute("data-slug")) || "";
  }

  function findLesson(s) {
    var list = window.TRAINER_LESSONS || [];
    for (var i = 0; i < list.length; i++) if (list[i].slug === s) return list[i];
    return null;
  }
  function findTask(s) {
    var list = window.TRAINER_TASKS || [];
    for (var i = 0; i < list.length; i++) if (list[i].slug === s) return list[i];
    return null;
  }
  function findEntry(s) {
    var list = window.TRAINER_LIBRARY || [];
    for (var i = 0; i < list.length; i++) if (list[i].slug === s) return list[i];
    return null;
  }

  function nextParam() {
    try {
      var u = new URL(window.location.href);
      return u.searchParams.get("next") || "";
    } catch (e) { return ""; }
  }

  function goAfterLogin() {
    var n = nextParam();
    if (n && n.charAt(0) !== "/" && n.indexOf("://") === -1 && n.indexOf("..") === -1) {
      window.location.href = Trainer.url(n);
      return;
    }
    window.location.href = Trainer.url("dashboard.html");
  }

  function bindLogout() {
    var btn = Trainer.$("logout-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      TrainerAuth.signOut().then(function () {
        window.location.href = Trainer.url("index.html");
      });
    });
  }

  function initLogin() {
    var form = Trainer.$("login-form");
    if (!form) return;
    var box = Trainer.$("form-messages");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var email = (Trainer.$("email").value || "").trim();
      var password = Trainer.$("password").value || "";
      var btn = form.querySelector("button[type=submit]");
      if (btn) btn.disabled = true;
      TrainerAuth.signIn(email, password).then(function (res) {
        if (res.error) Trainer.showFlash(box, res.error, "error");
        else goAfterLogin();
      }).catch(function (err) {
        Trainer.showFlash(box, err.message || "Не удалось войти.", "error");
      }).finally(function () { if (btn) btn.disabled = false; });
    });
  }

  function initRegister() {
    var form = Trainer.$("register-form");
    if (!form) return;
    var box = Trainer.$("form-messages");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = (Trainer.$("display-name").value || "").trim();
      var email = (Trainer.$("email").value || "").trim();
      var password = Trainer.$("password").value || "";
      var confirm = Trainer.$("confirm").value || "";
      if (name.length < 2) { Trainer.showFlash(box, "Укажите отображаемое имя (не меньше двух символов).", "error"); return; }
      if (password.length < 8) { Trainer.showFlash(box, "Пароль должен содержать не меньше восьми символов.", "error"); return; }
      if (password !== confirm) { Trainer.showFlash(box, "Пароль и подтверждение не совпадают.", "error"); return; }
      var btn = form.querySelector("button[type=submit]");
      if (btn) btn.disabled = true;
      TrainerAuth.signUp(email, password, name).then(function (res) {
        if (res.error) { Trainer.showFlash(box, res.error, "error"); return; }
        if (res.needsConfirm) {
          Trainer.showFlash(box, "Учётная запись создана. На почту отправлено письмо для подтверждения (если в проекте включено подтверждение). После подтверждения войдите.", "ok");
          form.reset();
        } else {
          window.location.href = Trainer.url("dashboard.html");
        }
      }).catch(function (err) {
        Trainer.showFlash(box, err.message || "Не удалось зарегистрироваться.", "error");
      }).finally(function () { if (btn) btn.disabled = false; });
    });
  }

  function initReset() {
    var requestForm = Trainer.$("reset-request-form");
    var setForm = Trainer.$("reset-set-form");
    var box = Trainer.$("form-messages");
    var hash = window.location.hash || "";
    var isRecovery = hash.indexOf("type=recovery") !== -1 || hash.indexOf("type=magiclink") !== -1;
    if (setForm) setForm.hidden = !isRecovery;
    if (requestForm) requestForm.hidden = isRecovery;
    if (requestForm) {
      requestForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var email = (Trainer.$("email").value || "").trim();
        var btn = requestForm.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        TrainerAuth.requestReset(email).then(function (res) {
          if (res.error) Trainer.showFlash(box, res.error, "error");
          else Trainer.showFlash(box, "Если эта почта зарегистрирована и в проекте настроена отправка писем, придёт ссылка для смены пароля.", "ok");
        }).finally(function () { if (btn) btn.disabled = false; });
      });
    }
    if (setForm) {
      setForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var password = Trainer.$("new-password").value || "";
        var confirm = Trainer.$("confirm").value || "";
        if (password.length < 8) { Trainer.showFlash(box, "Пароль должен содержать не меньше восьми символов.", "error"); return; }
        if (password !== confirm) { Trainer.showFlash(box, "Пароль и подтверждение не совпадают.", "error"); return; }
        var btn = setForm.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        TrainerAuth.updatePassword(password).then(function (res) {
          if (res.error) Trainer.showFlash(box, res.error, "error");
          else {
            Trainer.showFlash(box, "Пароль обновлён. Можно войти с новым паролем.", "ok");
            window.setTimeout(function () { window.location.href = Trainer.url("login.html"); }, 1200);
          }
        }).finally(function () { if (btn) btn.disabled = false; });
      });
    }
  }

  function initProfile(user) {
    if (page() !== "profile") return;
    var need = Trainer.$("need-login");
    var body = Trainer.$("profile-body");
    if (!user) {
      if (need) need.hidden = false;
      if (body) body.hidden = true;
      return;
    }
    if (need) need.hidden = true;
    if (body) body.hidden = false;
    var set = function (id, text) { var el = Trainer.$(id); if (el) el.textContent = text; };
    set("prof-name", user.displayName || "");
    set("prof-email", user.email || "");
    var prof = TrainerAuth.getProfile();
    set("prof-created", Trainer.formatWhen((prof && prof.created_at) || user.createdAt));
    var nameInput = Trainer.$("display-name");
    if (nameInput && !nameInput.dataset.filled) {
      nameInput.value = user.displayName || "";
      nameInput.dataset.filled = "1";
    }
    Promise.all([
      TrainerApi.listLessonReads(),
      TrainerApi.listTaskProgress(),
      TrainerApi.listAttempts(null, 200),
      TrainerApi.listBookmarks()
    ]).then(function (parts) {
      var reads = parts[0], prog = parts[1], attempts = parts[2], books = parts[3];
      var solved = prog.filter(function (p) { return p.status === "solved"; }).length;
      set("prof-lessons", String(reads.length));
      set("prof-solved", String(solved));
      set("prof-attempts", String(attempts.length));
      set("prof-bookmarks", String(books.length));
    });
  }

  function bindProfileForms() {
    if (page() !== "profile") return;
    var nameForm = Trainer.$("name-form");
    var box = Trainer.$("form-messages");
    if (nameForm) {
      nameForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var name = (Trainer.$("display-name").value || "").trim();
        if (name.length < 2) { Trainer.showFlash(box, "Укажите отображаемое имя (не меньше двух символов).", "error"); return; }
        var btn = nameForm.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        TrainerAuth.updateDisplayName(name).then(function (res) {
          if (res.error) Trainer.showFlash(box, res.error, "error");
          else {
            Trainer.showFlash(box, "Имя сохранено.", "ok");
            var el = Trainer.$("prof-name");
            if (el) el.textContent = name;
          }
        }).finally(function () { if (btn) btn.disabled = false; });
      });
    }
    var passForm = Trainer.$("password-form");
    if (passForm) {
      passForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var password = Trainer.$("new-password").value || "";
        var confirm = Trainer.$("confirm").value || "";
        if (password.length < 8) { Trainer.showFlash(box, "Пароль должен содержать не меньше восьми символов.", "error"); return; }
        if (password !== confirm) { Trainer.showFlash(box, "Пароль и подтверждение не совпадают.", "error"); return; }
        var btn = passForm.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        TrainerAuth.updatePassword(password).then(function (res) {
          if (res.error) Trainer.showFlash(box, res.error, "error");
          else {
            Trainer.showFlash(box, "Пароль обновлён.", "ok");
            passForm.reset();
          }
        }).finally(function () { if (btn) btn.disabled = false; });
      });
    }
  }

  function initDashboard(user) {
    if (page() !== "dashboard") return;
    var need = Trainer.$("need-login");
    var body = Trainer.$("dashboard-body");
    if (!user) {
      if (need) need.hidden = false;
      if (body) body.hidden = true;
      return;
    }
    if (need) need.hidden = true;
    if (body) body.hidden = false;
    var hello = Trainer.$("dash-hello");
    if (hello) hello.textContent = "Здравствуйте, " + (user.displayName || user.email) + ".";
    var lessons = window.TRAINER_LESSONS || [];
    var tasks = window.TRAINER_TASKS || [];
    Promise.all([
      TrainerApi.listLessonReads(),
      TrainerApi.listTaskProgress(),
      TrainerApi.listAttempts(null, 8)
    ]).then(function (parts) {
      var reads = parts[0], prog = parts[1], recent = parts[2];
      var readSet = {};
      reads.forEach(function (r) { readSet[r.lesson_slug] = true; });
      var nRead = reads.length;
      var nSolved = prog.filter(function (p) { return p.status === "solved"; }).length;
      var nTried = prog.filter(function (p) { return p.status === "attempted"; }).length;
      var line = Trainer.$("dash-progress");
      if (line) {
        line.innerHTML = "Прочитано уроков: <strong>" + nRead + " из " + lessons.length + "</strong>. Решено задач: <strong>" + nSolved + " из " + tasks.length + "</strong>" + (nTried ? ", ещё " + nTried + " начаты" : "") + ".";
      }
      var m1 = qs("#meter-lessons span");
      var m2 = qs("#meter-tasks span");
      if (m1) m1.style.width = (lessons.length ? (nRead / lessons.length * 100) : 0) + "%";
      if (m2) m2.style.width = (tasks.length ? (nSolved / tasks.length * 100) : 0) + "%";
      var nextL = null;
      for (var i = 0; i < lessons.length; i++) if (!readSet[lessons[i].slug]) { nextL = lessons[i]; break; }
      var nl = Trainer.$("dash-next-lesson");
      if (nl) {
        if (nextL) nl.innerHTML = "Следующий непрочитанный урок: <a href=\"" + Trainer.esc(Trainer.url("theory/" + nextL.slug + ".html")) + "\">" + Trainer.esc(nextL.order + ". " + nextL.title) + "</a>.";
        else nl.textContent = "Все уроки отмечены как прочитанные.";
      }
      var solved = {};
      prog.forEach(function (p) { if (p.status === "solved") solved[p.task_slug] = true; });
      var nextT = null;
      for (var j = 0; j < tasks.length; j++) if (!solved[tasks[j].slug]) { nextT = tasks[j]; break; }
      var nt = Trainer.$("dash-next-task");
      if (nt) {
        if (nextT) nt.innerHTML = "Ближайшая нерешённая задача: <a href=\"" + Trainer.esc(Trainer.url("tasks/" + nextT.slug + ".html")) + "\">" + Trainer.esc(nextT.title) + "</a> (" + Trainer.esc(Trainer.LEVEL_LABEL[nextT.level] || nextT.level) + ").";
        else nt.textContent = "Все задачи решены.";
      }
      var recentBox = Trainer.$("dash-recent");
      var titles = {};
      tasks.forEach(function (t) { titles[t.slug] = t.title; });
      if (recentBox) {
        if (!recent.length) { recentBox.hidden = true; }
        else {
          recentBox.hidden = false;
          var rows = recent.map(function (a) {
            return "<tr><td>" + Trainer.esc(Trainer.formatWhen(a.created_at)) + "</td><td><a href=\"" + Trainer.esc(Trainer.url("tasks/" + a.task_slug + ".html")) + "\">" + Trainer.esc(titles[a.task_slug] || a.task_slug) + "</a></td><td>" + a.passed + "/" + a.total + ", " + Trainer.esc(a.status) + "</td></tr>";
          }).join("");
          var tb = qs("#dash-recent-body");
          if (tb) tb.innerHTML = rows;
        }
      }
    });
  }

  function initTheoryIndex(user) {
    if (page() !== "theory-index") return;
    if (!user) {
      qsa(".mark-read").forEach(function (el) { el.hidden = true; });
      return;
    }
    TrainerApi.listLessonReads().then(function (reads) {
      var set = {};
      reads.forEach(function (r) { set[r.lesson_slug] = true; });
      qsa("[data-lesson]").forEach(function (el) {
        var s = el.getAttribute("data-lesson");
        var mark = qs(".mark-read", el);
        if (mark) mark.hidden = !set[s];
      });
    });
  }

  function initTheoryLesson(user) {
    if (page() !== "theory-lesson") return;
    var hint = Trainer.$("read-hint");
    var form = Trainer.$("read-form");
    var done = Trainer.$("read-done");
    if (!user) {
      if (hint) hint.hidden = false;
      if (form) form.hidden = true;
      if (done) done.hidden = true;
      return;
    }
    if (hint) hint.hidden = true;
    TrainerApi.listLessonReads().then(function (reads) {
      var isRead = reads.some(function (r) { return r.lesson_slug === slug(); });
      if (form) form.hidden = isRead;
      if (done) done.hidden = !isRead;
    });
    if (form && !form.dataset.bound) {
      form.dataset.bound = "1";
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var btn = form.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        TrainerApi.markLessonRead(slug()).then(function (res) {
          if (res && res.error) { alert(res.error); if (btn) btn.disabled = false; return; }
          form.hidden = true;
          if (done) done.hidden = false;
        });
      });
    }
  }

  function initTasksIndex(user) {
    if (page() !== "tasks-index") return;
    var statusCol = qsa(".col-status");
    statusCol.forEach(function (el) { el.hidden = !user; });
    if (!user) return;
    TrainerApi.listTaskProgress().then(function (prog) {
      var map = {};
      prog.forEach(function (p) { map[p.task_slug] = p.status; });
      qsa("[data-task]").forEach(function (tr) {
        var s = tr.getAttribute("data-task");
        var cell = qs(".col-status", tr);
        var st = map[s] || "not_started";
        if (cell) {
          cell.hidden = false;
          cell.className = "col-status st-" + st;
          cell.textContent = Trainer.STATUS_LABEL[st] || st;
        }
      });
    });
    var filters = qs(".level-filter");
    if (filters && !filters.dataset.bound) {
      filters.dataset.bound = "1";
      qsa(".level-filter a").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          var level = a.getAttribute("data-level") || "";
          qsa(".level-filter a").forEach(function (x) { x.classList.toggle("is-on", x === a); });
          qsa("tbody tr[data-level]").forEach(function (tr) {
            tr.hidden = !!(level && tr.getAttribute("data-level") !== level);
          });
        });
      });
    }
  }

  function renderResult(box, data) {
    if (!box) return;
    box.className = "result is-on st-" + (data.status || "");
    var html = "<p>" + Trainer.esc(data.message) + "</p>";
    if (data.compiler) {
      html += "<pre class=\"compiler\"><code>" + Trainer.esc(data.compiler) + "</code></pre>";
    }
    if (data.details && data.details.length) {
      html += "<ul>";
      data.details.forEach(function (d) {
        html += "<li>Тест " + d.index + (d.hidden ? " (скрытый)" : "") + ": " + (d.ok ? "пройден" : "не пройден");
        if (!d.ok && !d.hidden) {
          html += "<div class=\"io\">";
          html += "<div><h3>Вход</h3><pre><code>" + Trainer.esc(d.stdin) + "</code></pre></div>";
          html += "<div><h3>Ожидалось</h3><pre><code>" + Trainer.esc(d.expected) + "</code></pre></div>";
          html += "<div><h3>Получено</h3><pre><code>" + Trainer.esc(d.actual) + "</code></pre></div>";
          html += "</div>";
        } else if (!d.ok && d.message) {
          html += " — " + Trainer.esc(d.message);
        }
        html += "</li>";
      });
      html += "</ul>";
    }
    if (data.fallback) {
      html += "<div class=\"manual-tests notice\"><p>Открытые примеры для ручного сравнения:</p>";
      var task = findTask(slug());
      var pubs = (task && task.tests ? task.tests : []).filter(function (t) { return !t.hidden; });
      pubs.forEach(function (t, i) {
        html += "<div class=\"io\"><div><h3>Вход " + (i + 1) + "</h3><pre><code>" + Trainer.esc(t.stdin) + "</code></pre></div>";
        html += "<div><h3>Ожидалось " + (i + 1) + "</h3><pre><code>" + Trainer.esc(t.stdout) + "</code></pre></div></div>";
      });
      html += "</div>";
    }
    box.innerHTML = html;
    box.scrollIntoView({ block: "nearest" });
  }

  function initEditor() {
    try {
      var area = Trainer.$("code");
      if (!area || !global.CodeMirror) return null;
      var theme = document.documentElement.getAttribute("data-theme") === "dark" ? "default" : "neat";
      return global.CodeMirror.fromTextArea(area, {
        mode: "text/x-csharp",
        lineNumbers: true,
        indentUnit: 4,
        tabSize: 4,
        lineWrapping: true,
        theme: theme
      });
    } catch (e) {
      return null;
    }
  }

  var taskEditor = null;
  function initTaskPage(user) {
    if (page() !== "task") return;
    var task = findTask(slug());
    var form = Trainer.$("solve-form");
    var resultBox = Trainer.$("result");
    var hint = Trainer.$("login-hint");
    var statusLine = Trainer.$("task-status");
    if (!taskEditor) taskEditor = initEditor();
    var editor = taskEditor;
    if (hint) hint.hidden = !!user;
    if (form && form.dataset.bound && !user) return;
    if (user && task) {
      TrainerApi.getTaskProgress(task.slug).then(function (p) {
        if (p && statusLine) {
          statusLine.textContent = "Статус: " + (Trainer.STATUS_LABEL[p.status] || p.status) + ", попыток: " + p.attempt_count + ".";
        }
        if (p && p.last_code) {
          if (editor) editor.setValue(p.last_code);
          else if (Trainer.$("code")) Trainer.$("code").value = p.last_code;
        }
      });
      TrainerApi.listAttempts(task.slug, 15).then(function (rows) {
        var wrap = Trainer.$("attempts-wrap");
        var body = Trainer.$("attempts-body");
        if (!wrap || !body) return;
        if (!rows.length) { wrap.hidden = true; return; }
        wrap.hidden = false;
        body.innerHTML = rows.map(function (a) {
          return "<tr><td>" + Trainer.esc(Trainer.formatWhen(a.created_at)) + "</td><td>" + Trainer.esc(a.status) + "</td><td>" + a.passed + "/" + a.total + "</td></tr>";
        }).join("");
      });
    }
    if (!form) return;
  }

  function bindTaskForm() {
    if (page() !== "task") return;
    var task = findTask(slug());
    var form = Trainer.$("solve-form");
    var resultBox = Trainer.$("result");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    if (!taskEditor) taskEditor = initEditor();
    var editor = taskEditor;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!task) return;
      if (editor) editor.save();
      var code = editor ? editor.getValue() : (Trainer.$("code").value || "");
      var btn = form.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = "Проверяю…"; }
      TrainerRunner.check(code, task.tests || [], task.timeLimit || 2).then(function (result) {
        renderResult(resultBox, result);
        var user = TrainerAuth.currentUser();
        if (user && !result.fallback) {
          return TrainerApi.saveAttempt(task.slug, code, result).then(function (saved) {
            var statusLine = Trainer.$("task-status");
            if (saved && saved.status && statusLine) {
              statusLine.textContent = "Статус: " + (Trainer.STATUS_LABEL[saved.status] || saved.status) + ", попыток: " + saved.attempt_count + ".";
            }
            return TrainerApi.listAttempts(task.slug, 15).then(function (rows) {
              var wrap = Trainer.$("attempts-wrap");
              var body = Trainer.$("attempts-body");
              if (!wrap || !body) return;
              if (!rows.length) { wrap.hidden = true; return; }
              wrap.hidden = false;
              body.innerHTML = rows.map(function (a) {
                return "<tr><td>" + Trainer.esc(Trainer.formatWhen(a.created_at)) + "</td><td>" + Trainer.esc(a.status) + "</td><td>" + a.passed + "/" + a.total + "</td></tr>";
              }).join("");
            });
          });
        }
      }).catch(function (err) {
        renderResult(resultBox, { status: "unavailable", message: (err && err.message) || "Не удалось проверить решение.", fallback: true, details: [] });
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.textContent = "Проверить"; }
      });
    });
  }

  var libraryBound = false;
  function initLibraryIndex(user) {
    if (page() !== "library-index") return;
    var items = qsa(".lib-list li");
    function apply() {
      var q = ((Trainer.$("q") && Trainer.$("q").value) || "").trim().toLowerCase();
      var catBtn = qs(".filters a.is-on");
      var cat = (catBtn && catBtn.getAttribute("data-cat")) || "";
      var onlyBook = !!(Trainer.$("filter-book") && Trainer.$("filter-book").classList.contains("is-on"));
      items.forEach(function (li) {
        var hay = (li.getAttribute("data-search") || "");
        var ok = !q || hay.indexOf(q) !== -1;
        if (cat && li.getAttribute("data-cat") !== cat) ok = false;
        if (onlyBook && li.getAttribute("data-book") !== "1") ok = false;
        li.hidden = !ok;
      });
    }
    var bookBtn = Trainer.$("filter-book");
    if (bookBtn) bookBtn.hidden = !user;
    if (!libraryBound) {
      libraryBound = true;
      var form = qs("form.search");
      if (form) form.addEventListener("submit", function (ev) { ev.preventDefault(); apply(); });
      if (Trainer.$("q")) Trainer.$("q").addEventListener("input", apply);
      qsa(".filters a[data-cat], .filters a[data-all]").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          qsa(".filters a[data-cat], .filters a[data-all]").forEach(function (x) { x.classList.remove("is-on"); });
          a.classList.add("is-on");
          apply();
        });
      });
      if (bookBtn) {
        bookBtn.addEventListener("click", function (ev) {
          ev.preventDefault();
          bookBtn.classList.toggle("is-on");
          apply();
        });
      }
    }
    qsa(".mark-book").forEach(function (el) { el.hidden = true; });
    if (user) {
      TrainerApi.listBookmarks().then(function (rows) {
        var set = {};
        rows.forEach(function (r) { set[r.entry_slug] = true; });
        items.forEach(function (li) {
          var s = li.getAttribute("data-slug");
          if (set[s]) {
            li.setAttribute("data-book", "1");
            var mark = qs(".mark-book", li);
            if (mark) mark.hidden = false;
          }
        });
        if (bookBtn) bookBtn.hidden = false;
        apply();
      });
    }
  }

  function initLibraryEntry(user) {
    if (page() !== "library-entry") return;
    var btn = Trainer.$("bookmark-btn");
    if (!btn) return;
    if (!user) { btn.hidden = true; return; }
    btn.hidden = false;
    var on = false;
    TrainerApi.listBookmarks().then(function (rows) {
      on = rows.some(function (r) { return r.entry_slug === slug(); });
      btn.textContent = on ? "Убрать из закладок" : "Добавить в закладки";
    });
    if (!btn.dataset.bound) {
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        btn.disabled = true;
        TrainerApi.setBookmark(slug(), !on).then(function (res) {
          if (res && res.error) { alert(res.error); return; }
          on = !on;
          btn.textContent = on ? "Убрать из закладок" : "Добавить в закладки";
        }).finally(function () { btn.disabled = false; });
      });
    }
  }

  function onUser(user) {
    initProfile(user);
    initDashboard(user);
    initTheoryIndex(user);
    initTheoryLesson(user);
    initTasksIndex(user);
    initTaskPage(user);
    initLibraryIndex(user);
    initLibraryEntry(user);
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindLogout();
    bindProfileForms();
    initLogin();
    initRegister();
    initReset();
    TrainerAuth.ready(onUser);
    TrainerAuth.init();
    try { bindTaskForm(); } catch (e) {}
  });
})();
