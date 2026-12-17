import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const sb = createClient("https://vhltcmdutueedsbcqiqt.supabase.co", "sb_publishable_RBOxYUI-JYrgxGjDQBwQKw_LxFgdSaG");
let sentEmail = ""; let sentName = ""; let mode = "login";
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"\']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[c]));
function showAccount() {
  const back = $("account-modal-backdrop"), body = $("account-modal-body"); if (!back || !body) return;
  sb.auth.getUser().then(({data}) => {
    const user = data.user;
    if (user) {
      body.innerHTML = '<div class="account-profile-card"><h2>حساب کاربری</h2><p>ایمیل تأییدشده: <b dir="ltr">' + esc(user.email) + '</b></p><button id="sb-logout" class="btn btn-outline" type="button">خروج از حساب</button></div>';
    } else {
      body.innerHTML = '<h2>حساب کاربری</h2><div class="account-tabs"><button type="button" data-sb-mode="login" class="account-tab '+(mode==="login"?"active":"")+'">ورود</button><button type="button" data-sb-mode="register" class="account-tab '+(mode==="register"?"active":"")+'">ایجاد حساب</button></div><form id="sb-auth-form" style="display:grid;gap:12px">' + (mode==="register" ? '<label>نام و نام خانوادگی<input id="sb-name" maxlength="80" required></label>' : '') + '<label>ایمیل<input id="sb-email" type="email" dir="ltr" autocomplete="email" required value="' + esc(sentEmail) + '" ' + (sentEmail?"readonly":"") + '></label>' + (sentEmail ? '<label>کد ۶ رقمی (اگر لینک دریافت کردید، روی آن بزنید)<input id="sb-code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required dir="ltr"></label>' : '') + '<button class="btn btn-primary" type="submit">' + (sentEmail?"تأیید کد و ورود":"ارسال کد به ایمیل") + '</button><p id="sb-message" role="status"></p></form>';
    }
    back.hidden = false;
  });
}
document.addEventListener("click", (e) => {
  const modeButton = e.target.closest("[data-sb-mode]");
  if (modeButton) { e.preventDefault(); e.stopImmediatePropagation(); mode=modeButton.dataset.sbMode; sentEmail=""; showAccount(); return; }
  if (e.target.closest("#account-btn") || e.target.closest("#mobile-account-btn")) { e.preventDefault(); e.stopImmediatePropagation(); mode="login"; showAccount(); return; }
  if (e.target.closest("#sb-logout")) { e.preventDefault(); e.stopImmediatePropagation(); sb.auth.signOut().then(showAccount); }
}, true);
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "sb-auth-form") return;
  e.preventDefault(); e.stopImmediatePropagation();
  const msg=$("sb-message"), btn=e.target.querySelector("button[type=submit]"); btn.disabled=true; msg.textContent="در حال انجام…";
  try {
    if (!sentEmail) {
      const email=$("sb-email").value.trim().toLowerCase(); sentName=$("sb-name")?.value.trim() || "";
      const {error}=await sb.auth.signInWithOtp({email, options:{shouldCreateUser:mode==="register", data:mode==="register"?{full_name:sentName}:undefined}});
      if(error) throw error; sentEmail=email; showAccount();
    } else {
      const token=$("sb-code").value.trim(); const {error}=await sb.auth.verifyOtp({email:sentEmail,token,type:"email"});
      if(error) throw error; sentEmail=""; showAccount();
    }
  } catch(err) { msg.textContent=err.message || "خطا در ورود"; btn.disabled=false; }
}, true);
sb.auth.onAuthStateChange((_event, session) => {
  const label=$("account-btn-label"); if(label) label.textContent=session?.user?.email || "حساب کاربری";
});
sb.auth.getSession().then(({data}) => { const label=$("account-btn-label"); if(label) label.textContent=data.session?.user?.email || "حساب کاربری"; });