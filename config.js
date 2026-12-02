/* Настройки сайта.
 */

window.TRAINER_CONFIG = {
  
  supabaseUrl: "https://fkcfhobdcbgvdwmbiufy.supabase.co",

  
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
