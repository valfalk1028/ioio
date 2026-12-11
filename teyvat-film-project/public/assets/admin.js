(() => {
  const config = window.TFP_CONFIG || {};
  const form = document.querySelector("#login-form");
  const message = document.querySelector("#login-message");
  const sessionPanel = document.querySelector("#admin-session");
  if (!window.supabase || !config.SUPABASE_URL || config.SUPABASE_URL.includes("YOUR-PROJECT")) {
    if (message) message.textContent = "Supabaseの設定が必要です。READMEの初期設定を確認してください。";
    if (form) form.addEventListener("submit", e => { e.preventDefault(); message.textContent = "Supabase URLと公開キーを設定してからログインしてください。"; });
    return;
  }
  const client = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  form?.addEventListener("submit", async e => {
    e.preventDefault();
    message.textContent = "ログインしています…";
    const data = new FormData(form);
    const { error } = await client.auth.signInWithPassword({ email: data.get("email"), password: data.get("password") });
    if (error) { message.textContent = "ログインできませんでした。入力内容とSupabaseの設定を確認してください。"; return; }
    form.hidden = true;
    sessionPanel.hidden = false;
    message.textContent = "";
  });
  document.querySelector("#logout-button")?.addEventListener("click", async () => {
    await client.auth.signOut();
    form.hidden = false;
    sessionPanel.hidden = true;
    form.reset();
  });
})();
