/* Адаптер исполнения C#: выбранный сервис из config.js плюс ручное сравнение. */
(function (global) {
  function normalizeOutput(text) {
    text = String(text == null ? "" : text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var lines = text.split("\n").map(function (line) { return line.replace(/[ \t]+$/, ""); });
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines.join("\n");
  }


  function b64encode(s) {
    return btoa(unescape(encodeURIComponent(String(s == null ? "" : s))));
  }

  function b64decode(s) {
    if (s == null || s === "") return "";
    try {
      return decodeURIComponent(escape(atob(s)));
    } catch (e) {
      try { return atob(s); } catch (e2) { return String(s); }
    }
  }

  function getRunnerConf() {

    var cfg = Trainer.config();
    var name = cfg.runner || "judge0";
    var runners = cfg.runners || {};
    return runners[name] || runners.judge0 || { kind: "judge0", endpoint: "https://ce.judge0.com", languageId: 51 };
  }

  function timeout(ms, label) {
    return new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error(label || "Превышено время ожидания исполнителя.")); }, ms);
    });
  }

  async function fetchJson(url, options, waitMs) {
    var res = await Promise.race([
      fetch(url, options),
      timeout(waitMs || 45000, "Нет ответа от исполнителя кода.")
    ]);
    return res;
  }

  function isRateLimited(res, body) {
    if (!res) return false;
    if (res.status === 429 || res.status === 503) return true;
    var t = (typeof body === "string" ? body : JSON.stringify(body || "")).toLowerCase();
    return t.indexOf("rate") !== -1 && t.indexOf("limit") !== -1;
  }

  function fallbackResult(reason) {
    return {
      ok: false,
      fallback: true,
      status: "unavailable",
      message: reason,
      passed: 0,
      total: 0,
      details: [],
      compiler: ""
    };
  }

  async function runJudge0(conf, source, tests, timeLimit) {
    var base = String(conf.endpoint || "https://ce.judge0.com").replace(/\/$/, "");
    var lang = conf.languageId || 51;
    var cpu = Math.max(1, Math.min(5, Number(timeLimit) || 2));
    var submissions = tests.map(function (t) {
      return {
        source_code: b64encode(source),
        language_id: lang,
        stdin: b64encode(t.stdin || ""),
        cpu_time_limit: cpu,
        wall_time_limit: Math.max(2, Math.min(10, cpu + 3)),
        memory_limit: 128000
      };
    });
    var created = await fetchJson(base + "/submissions/batch?base64_encoded=true", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ submissions: submissions })
    });
    var raw = await created.text();
    if (!created.ok) {
      if (isRateLimited(created, raw)) {
        throw Object.assign(new Error("Публичный исполнитель временно ограничил частоту запросов."), { fallback: true });
      }
      throw Object.assign(new Error("Исполнитель вернул ошибку HTTP " + created.status + "."), { fallback: true });
    }
    var tokens = JSON.parse(raw);
    if (!Array.isArray(tokens) || !tokens.length || !tokens[0].token) {
      throw Object.assign(new Error("Исполнитель вернул неожиданный ответ."), { fallback: true });
    }
    var tokenStr = tokens.map(function (x) { return x.token; }).join(",");
    var started = Date.now();
    var results = null;
    while (Date.now() - started < 40000) {
      await new Promise(function (ok) { setTimeout(ok, 600); });
      var polled = await fetchJson(base + "/submissions/batch?tokens=" + encodeURIComponent(tokenStr) + "&base64_encoded=true&fields=stdout,stderr,compile_output,message,status,time,memory", { headers: { "Accept": "application/json" } });
      var ptext = await polled.text();
      if (!polled.ok) {
        if (isRateLimited(polled, ptext)) {
          throw Object.assign(new Error("Публичный исполнитель временно ограничил частоту запросов."), { fallback: true });
        }
        throw Object.assign(new Error("Не удалось получить результат проверки (HTTP " + polled.status + ")."), { fallback: true });
      }
      var data = JSON.parse(ptext);
      var subs = data.submissions || data;
      var pending = false;
      for (var i = 0; i < subs.length; i++) {
        var sid = subs[i] && subs[i].status && subs[i].status.id;
        if (sid === 1 || sid === 2 || sid == null) { pending = true; break; }
      }
      if (!pending) { results = subs; break; }
    }
    if (!results) {
      throw Object.assign(new Error("Исполнитель не вернул результат за отведённое время."), { fallback: true });
    }
    return results.map(function (res) {
      var sid = (res.status || {}).id;
      var desc = (res.status || {}).description || "";
      var kind = "ok";
      if (sid === 6) kind = "compile";
      else if (sid === 5) kind = "timeout";
      else if (sid === 3) kind = "ok";
      else kind = "runtime";
      return {
        kind: kind,
        stdout: b64decode(res.stdout || ""),
        stderr: b64decode(res.stderr || ""),
        compiler: b64decode(res.compile_output || ""),
        message: desc
      };
    });
  }

  async function runWandbox(conf, source, tests) {
    var endpoint = conf.endpoint || "https://wandbox.org/api/compile.json";
    var compiler = conf.compiler || "mono-6.12.0.199";
    var out = [];
    for (var i = 0; i < tests.length; i++) {
      var created = await fetchJson(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          compiler: compiler,
          code: source,
          stdin: tests[i].stdin || "",
          save: false
        })
      }, 60000);
      var raw = await created.text();
      if (!created.ok) {
        if (isRateLimited(created, raw)) {
          throw Object.assign(new Error("Публичный исполнитель временно ограничил частоту запросов."), { fallback: true });
        }
        throw Object.assign(new Error("Исполнитель вернул ошибку HTTP " + created.status + "."), { fallback: true });
      }
      var data = JSON.parse(raw);
      var status = String(data.status == null ? "" : data.status);
      var compilerMsg = data.compiler_error || data.compiler_message || "";
      var kind = "ok";
      if (compilerMsg && !data.program_output && status !== "0") kind = "compile";
      else if (status && status !== "0") kind = "runtime";
      out.push({
        kind: kind,
        stdout: data.program_output || "",
        stderr: data.program_error || "",
        compiler: compilerMsg,
        message: status
      });
    }
    return out;
  }

  function compareRuns(tests, runs) {
    var details = [];
    var passed = 0;
    var compiler = "";
    var overall = "solved";
    for (var i = 0; i < tests.length; i++) {
      var test = tests[i];
      var run = runs[i] || { kind: "runtime", stdout: "", message: "нет результата" };
      if (run.compiler) compiler = run.compiler;
      var item = { index: i + 1, hidden: !!test.hidden, ok: false, stdin: test.stdin || "", expected: test.stdout || "", actual: run.stdout || "", message: "" };
      if (run.kind === "compile") {
        item.message = "ошибка компиляции";
        if (overall === "solved") overall = "compile";
      } else if (run.kind === "timeout") {
        item.message = "превышено время";
        if (overall === "solved") overall = "timeout";
      } else if (run.kind === "runtime") {
        item.message = "ошибка выполнения" + (run.stderr ? ": " + String(run.stderr).split("\n")[0] : "");
        if (overall === "solved") overall = "runtime";
      } else {
        var expected = normalizeOutput(test.stdout || "");
        var actual = normalizeOutput(run.stdout || "");
        item.expected = expected;
        item.actual = actual;
        if (actual === expected) {
          item.ok = true;
          passed += 1;
        } else {
          item.message = "неверный вывод";
          if (overall === "solved") overall = "wrong";
        }
      }
      details.push(item);
    }
    var messages = {
      solved: "Все тесты пройдены.",
      wrong: "Решение прошло " + passed + " из " + tests.length + " тестов.",
      compile: "Программа не скомпилировалась.",
      runtime: "Программа завершилась с ошибкой на одном из тестов.",
      timeout: "Программа превысила ограничение по времени."
    };
    return {
      ok: overall === "solved",
      fallback: false,
      status: overall,
      message: messages[overall] || messages.wrong,
      passed: passed,
      total: tests.length,
      details: details,
      compiler: compiler
    };
  }

  async function check(source, tests, timeLimit) {
    if (!source || !String(source).trim()) {
      return { ok: false, status: "compile", message: "Вставьте текст программы.", passed: 0, total: (tests || []).length, details: [], compiler: "" };
    }
    var conf = getRunnerConf();
    var kind = conf.kind || "judge0";
    try {
      var runs;
      if (kind === "wandbox") runs = await runWandbox(conf, source, tests);
      else runs = await runJudge0(conf, source, tests, timeLimit);
      return compareRuns(tests, runs);
    } catch (err) {
      var reason;
      if (err && err.fallback) {
        reason = err.message;
      } else if (err && (err.name === "TypeError" || String(err).indexOf("Failed to fetch") !== -1 || String(err).indexOf("NetworkError") !== -1)) {
        reason = "Не удалось связаться с исполнителем кода (сеть, блокировка или ограничение доступа).";
      } else {
        reason = (err && err.message) || "Исполнитель кода недоступен.";
      }
      reason += " Можно запустить программу у себя и сравнить вывод с открытыми примерами ниже. Скрытые тесты без исполнителя автоматически не проверяются.";
      return fallbackResult(reason);
    }
  }

  global.TrainerRunner = {
    check: check,
    normalizeOutput: normalizeOutput,
    getRunnerConf: getRunnerConf
  };
})(window);
