/* Вход, регистрация, выход, сброс пароля и профиль через Supabase Auth. */
(function (global) {
  var client = null;
  var session = null;
  var profile = null;
  var listeners = [];

  function ready(fn) {
    listeners.push(fn);
    if (stateKnown) fn(currentUser());
  }

  var stateKnown = false;

  function currentUser() {
    if (!session || !session.user) return null;
    var u = session.user;
    var meta = u.user_metadata || {};
    return {
      id: u.id,
      email: u.email || "",
      displayName: (profile && profile.display_name) || meta.display_name || meta.username || (u.email ? u.email.split("@")[0] : "Студент"),
      createdAt: u.created_at,
      raw: u
    };
  }

  function emit() {
    var user = currentUser();
    Trainer.renderNav(user);
    listeners.forEach(function (fn) {
      try { fn(user); } catch (e) {}
    });
  }

  function authError(err) {
    if (!err) return "Неизвестная ошибка.";
    var m = err.message || String(err);
    var s = (m || "").toLowerCase();
    if (s.indexOf("invalid login") !== -1) return "Неверная почта или пароль.";
    if (s.indexOf("already registered") !== -1 || s.indexOf("already been registered") !== -1) {
      return "Эта почта уже зарегистрирована. Войдите или сбросьте пароль.";
    }
    if (s.indexOf("email rate") !== -1 || s.indexOf("rate limit") !== -1) {
      return "Превышен лимит писем Supabase (у встроенной почты — 2 письма в час). Подождите или попросите преподавателя отключить подтверждение почты.";
    }
    if (s.indexOf("not authorized") !== -1) {
      return "Встроенная почта Supabase доставляет письма только участникам команды проекта. Для учебного класса лучше отключить подтверждение почты (см. инструкцию).";
    }
    if (s.indexOf("password") !== -1 && s.indexOf("6") !== -1) {
      return "Пароль слишком короткий для Supabase.";
    }
    return m;
  }

  async function init() {
    if (!Trainer.isConfigured() || !global.supabase || !global.supabase.createClient) {
      stateKnown = true;
      emit();
      return;
    }
    var cfg = Trainer.config();
    client = global.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "implicit"
      }
    });
    global.TrainerClient = client;
    var res = await client.auth.getSession();
    session = (res.data && res.data.session) || null;
    if (session) await loadProfile();
    stateKnown = true;
    emit();
    client.auth.onAuthStateChange(async function (event, next) {
      session = next;
      if (session) await loadProfile();
      else profile = null;
      emit();
    });
  }

  async function loadProfile() {
    if (!client || !session) { profile = null; return; }
    var res = await client.from("profiles").select("id, display_name, created_at").eq("id", session.user.id).maybeSingle();
    if (res.error) {
      profile = null;
      return;
    }
    if (!res.data) {
      var name = (session.user.user_metadata || {}).display_name || (session.user.email || "").split("@")[0] || "Студент";
      var ins = await client.from("profiles").insert({ id: session.user.id, display_name: name }).select("id, display_name, created_at").maybeSingle();
      profile = ins.data || { id: session.user.id, display_name: name };
      return;
    }
    profile = res.data;
  }

  async function signUp(email, password, displayName) {
    if (!client) return { error: "Supabase ещё не настроен. Впишите адрес проекта и ключ в config.js." };
    var res = await client.auth.signUp({
      email: email,
      password: password,
      options: {
        data: { display_name: displayName },
        emailRedirectTo: Trainer.absUrl("index.html")
      }
    });
    if (res.error) return { error: authError(res.error) };
    var hasSession = !!(res.data && res.data.session);
    if (hasSession) {
      session = res.data.session;
      await loadProfile();
      if (profile && displayName && profile.display_name !== displayName) {
        await client.from("profiles").update({ display_name: displayName }).eq("id", session.user.id);
        profile.display_name = displayName;
      }
      emit();
      return { ok: true, needsConfirm: false };
    }
    return { ok: true, needsConfirm: true };
  }

  async function signIn(email, password) {
    if (!client) return { error: "Supabase ещё не настроен. Впишите адрес проекта и ключ в config.js." };
    var res = await client.auth.signInWithPassword({ email: email, password: password });
    if (res.error) return { error: authError(res.error) };
    session = res.data.session;
    await loadProfile();
    emit();
    return { ok: true };
  }

  async function signOut() {
    if (client) await client.auth.signOut();
    session = null;
    profile = null;
    emit();
  }

  async function requestReset(email) {
    if (!client) return { error: "Supabase ещё не настроен. Впишите адрес проекта и ключ в config.js." };
    var res = await client.auth.resetPasswordForEmail(email, {
      redirectTo: Trainer.absUrl("reset.html")
    });
    if (res.error) return { error: authError(res.error) };
    return { ok: true };
  }

  async function updatePassword(password) {
    if (!client) return { error: "Нет подключения к Supabase." };
    var res = await client.auth.updateUser({ password: password });
    if (res.error) return { error: authError(res.error) };
    return { ok: true };
  }

  async function updateDisplayName(name) {
    if (!client || !session) return { error: "Сначала войдите." };
    var res = await client.from("profiles").update({ display_name: name }).eq("id", session.user.id);
    if (res.error) return { error: res.error.message };
    await client.auth.updateUser({ data: { display_name: name } });
    if (profile) profile.display_name = name;
    emit();
    return { ok: true };
  }

  function getClient() { return client; }
  function getProfile() { return profile; }

  global.TrainerAuth = {
    init: init,
    ready: ready,
    currentUser: currentUser,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    requestReset: requestReset,
    updatePassword: updatePassword,
    updateDisplayName: updateDisplayName,
    getClient: getClient,
    getProfile: getProfile,
    authError: authError
  };
})(window);
