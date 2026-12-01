/* Сохранение прогресса в таблицах Supabase (только свои строки, через RLS). */
(function (global) {
  function client() {
    return TrainerAuth.getClient();
  }

  function requireClient() {
    var c = client();
    if (!c || !TrainerAuth.currentUser()) return null;
    return c;
  }

  async function listLessonReads() {
    var c = requireClient();
    if (!c) return [];
    var res = await c.from("lesson_reads").select("lesson_slug, read_at");
    if (res.error) return [];
    return res.data || [];
  }

  async function markLessonRead(slug) {
    var c = requireClient();
    if (!c) return { error: "Сначала войдите, чтобы сохранить отметку." };
    var res = await c.from("lesson_reads").upsert({ lesson_slug: slug, read_at: new Date().toISOString() }, { onConflict: "user_id,lesson_slug" });
    if (res.error) return { error: res.error.message };
    return { ok: true };
  }

  async function listTaskProgress() {
    var c = requireClient();
    if (!c) return [];
    var res = await c.from("task_progress").select("task_slug, status, last_code, attempt_count, solved_at, updated_at");
    if (res.error) return [];
    return res.data || [];
  }

  async function getTaskProgress(slug) {
    var c = requireClient();
    if (!c) return null;
    var res = await c.from("task_progress").select("task_slug, status, last_code, attempt_count, solved_at, updated_at").eq("task_slug", slug).maybeSingle();
    if (res.error) return null;
    return res.data || null;
  }

  async function saveAttempt(slug, code, result) {
    var c = requireClient();
    if (!c) return { saved: false };
    var prev = await getTaskProgress(slug);
    var count = (prev && prev.attempt_count ? prev.attempt_count : 0) + 1;
    var status = result.status === "solved" ? "solved" : "attempted";
    if (prev && prev.status === "solved") status = "solved";
    var solvedAt = (status === "solved") ? ((prev && prev.solved_at) || new Date().toISOString()) : null;
    var ins = await c.from("attempts").insert({
      task_slug: slug,
      code: code,
      status: result.status,
      passed: result.passed || 0,
      total: result.total || 0,
      message: result.message || ""
    });
    var up = await c.from("task_progress").upsert({
      task_slug: slug,
      status: status,
      last_code: code,
      attempt_count: count,
      solved_at: solvedAt,
      updated_at: new Date().toISOString()
    }, { onConflict: "user_id,task_slug" });
    if ((ins && ins.error) || (up && up.error)) {
      return { saved: false, error: (ins.error || up.error).message };
    }
    return { saved: true, attempt_count: count, status: status };
  }

  async function listAttempts(slug, limit) {
    var c = requireClient();
    if (!c) return [];
    var q = c.from("attempts").select("id, task_slug, status, passed, total, message, created_at").order("created_at", { ascending: false }).limit(limit || 20);
    if (slug) q = q.eq("task_slug", slug);
    var res = await q;
    if (res.error) return [];
    return res.data || [];
  }

  async function listBookmarks() {
    var c = requireClient();
    if (!c) return [];
    var res = await c.from("bookmarks").select("entry_slug, created_at");
    if (res.error) return [];
    return res.data || [];
  }

  async function setBookmark(slug, on) {
    var c = requireClient();
    if (!c) return { error: "Сначала войдите, чтобы сохранить закладку." };
    var res;
    if (on) {
      res = await c.from("bookmarks").upsert({ entry_slug: slug, created_at: new Date().toISOString() }, { onConflict: "user_id,entry_slug" });
    } else {
      res = await c.from("bookmarks").delete().eq("entry_slug", slug);
    }
    if (res.error) return { error: res.error.message };
    return { ok: true };
  }

  global.TrainerApi = {
    listLessonReads: listLessonReads,
    markLessonRead: markLessonRead,
    listTaskProgress: listTaskProgress,
    getTaskProgress: getTaskProgress,
    saveAttempt: saveAttempt,
    listAttempts: listAttempts,
    listBookmarks: listBookmarks,
    setBookmark: setBookmark
  };
})(window);
