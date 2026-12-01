/* Настройки сайта.
 *
 * Этот файл загружается в браузере, поэтому сюда можно класть только
 * общедоступные сведения: адрес проекта Supabase и anon / publishable key.
 * Они и задуманы как публичные. Ключ service_role сюда класть нельзя никогда.
 *
 * Поле runner выбирает исполнитель C#. Реализации описаны в js/runner.js,
 * поэтому сервис можно сменить, не трогая остальные страницы.
 */

window.TRAINER_CONFIG = {
  // Project Settings → API → Project URL
  // Пример: "https://abcdefghijklmnop.supabase.co"
  supabaseUrl: "https://fkcfhobdcbgvdwmbiufy.supabase.co",

  // Project Settings → API → anon public (или publishable). Не service_role.
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrY2Zob2JkY2JndmR3bWJpdWZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMDI3NjksImV4cCI6MjExMTY3ODc2OX0.CMsSvV9QJvBfy8Uwy0UTEeeA8-ROHQihMJarCLtAt54",

  // "judge0" — публичный Judge0 CE (по умолчанию).
  // "wandbox" — запасной общедоступный компилятор (Mono).
  runner: "judge0",

  runners: {
    judge0: {
      kind: "judge0",
      endpoint: "https://ce.judge0.com",
      languageId: 51
    },
    wandbox: {
      kind: "wandbox",
      endpoint: "https://wandbox.org/api/compile.json",
      compiler: "mono-6.12.0.199"
    }
  }
};
