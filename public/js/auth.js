/**
 * auth.js — Authentication logic using Supabase JS SDK
 *
 * Handles:
 *  - Email/password sign-in and sign-up
 *  - Google OAuth (popup)
 *  - Forgot-password flow (magic reset link)
 *  - Redirect after successful auth (returns to the page that triggered login)
 *  - Shared helpers: getSession(), requireAuth(), signOut()
 *
 * IMPORTANT: Replace SUPABASE_URL and SUPABASE_ANON_KEY with your project values
 * before deploying. These are safe to expose in the browser (anon key is public).
 */

// ─── CONFIG ────────────────────────────────────────────────────────────────
const SUPABASE_URL      = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

// ─── CLIENT ────────────────────────────────────────────────────────────────
// supabase is loaded globally by the CDN <script> tag in auth.html
// On non-auth pages it is loaded via a shared <script> include in each HTML file
const _supabase = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

/**
 * Returns the Supabase client. Throws if SDK not loaded.
 */
function getClient() {
  if (!_supabase) throw new Error('Supabase SDK not loaded');
  return _supabase;
}

// ─── SESSION HELPERS (used by all pages) ───────────────────────────────────

/**
 * Returns the current session, or null if not signed in.
 * @returns {Promise<import('@supabase/supabase-js').Session|null>}
 */
async function getSession() {
  const { data } = await getClient().auth.getSession();
  return data.session;
}

/**
 * Returns the current user object, or null.
 */
async function getUser() {
  const session = await getSession();
  return session ? session.user : null;
}

/**
 * Guard: if user is not logged in, redirect to /auth.html and save return URL.
 * Call at the top of pages that require auth (today.html, history.html).
 */
async function requireAuth() {
  const session = await getSession();
  if (!session) {
    const returnTo = encodeURIComponent(location.pathname + location.search);
    location.href = `/auth.html?returnTo=${returnTo}`;
  }
  return session;
}

/**
 * Sign out and redirect to home.
 */
async function signOut() {
  await getClient().auth.signOut();
  location.href = '/index.html';
}

// ─── AUTH PAGE STATE ────────────────────────────────────────────────────────
// (Only runs when on auth.html — elements won't exist on other pages)

let currentTab = 'login'; // 'login' | 'register' | 'forgot'

function switchTab(tab) {
  currentTab = tab;

  const tabsRow      = document.getElementById('authTabs');
  const loginBtn     = document.getElementById('tabLogin');
  const registerBtn  = document.getElementById('tabRegister');
  const authForm     = document.getElementById('authForm');
  const forgotRow    = document.getElementById('forgotRow');
  const forgotSec    = document.getElementById('forgotSection');
  const groupConfirm = document.getElementById('groupConfirm');
  const inputPass    = document.getElementById('inputPassword');
  const btnText      = document.getElementById('btnSubmitText');

  // Clear errors on tab switch
  clearErrors();

  if (tab === 'forgot') {
    authForm.classList.add('hidden');
    forgotRow.classList.add('hidden');
    forgotSec.classList.remove('hidden');
    tabsRow.classList.add('hidden');
    return;
  }

  // Show main form
  authForm.classList.remove('hidden');
  forgotRow.classList.remove('hidden');
  forgotSec.classList.add('hidden');
  tabsRow.classList.remove('hidden');

  if (tab === 'login') {
    loginBtn.classList.replace('btn-ghost', 'btn-secondary');
    registerBtn.classList.replace('btn-secondary', 'btn-ghost');
    groupConfirm.classList.add('hidden');
    inputPass.autocomplete = 'current-password';
    btnText.textContent = '登录';
    forgotRow.classList.remove('hidden');
  } else {
    registerBtn.classList.replace('btn-ghost', 'btn-secondary');
    loginBtn.classList.replace('btn-secondary', 'btn-ghost');
    groupConfirm.classList.remove('hidden');
    inputPass.autocomplete = 'new-password';
    btnText.textContent = '创建账号';
    forgotRow.classList.add('hidden');
  }
}

// ─── FORM SUBMIT ────────────────────────────────────────────────────────────

async function handleSubmit(event) {
  event.preventDefault();
  clearErrors();

  const email    = document.getElementById('inputEmail').value.trim();
  const password = document.getElementById('inputPassword').value;

  if (!validateEmail(email)) {
    showFieldError('errorEmail', 'groupEmail', '请输入有效的邮箱地址');
    return;
  }
  if (password.length < 8) {
    showFieldError('errorPassword', 'groupPassword', '密码至少需要 8 位');
    return;
  }

  if (currentTab === 'register') {
    const confirm = document.getElementById('inputConfirm').value;
    if (password !== confirm) {
      showFieldError('errorConfirm', 'groupConfirm', '两次密码不一致');
      return;
    }
  }

  setLoading(true);

  try {
    if (currentTab === 'login') {
      await doSignIn(email, password);
    } else {
      await doSignUp(email, password);
    }
  } catch (err) {
    showGlobalError(friendlyError(err.message));
  } finally {
    setLoading(false);
  }
}

async function doSignIn(email, password) {
  const { error } = await getClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
  redirectAfterAuth();
}

async function doSignUp(email, password) {
  const { error } = await getClient().auth.signUp({ email, password });
  if (error) throw error;
  // Supabase sends a confirmation email by default.
  // Show success message instead of redirecting immediately.
  showToast('注册成功！请查收邮件完成验证 ✓', 'success', 5000);
  switchTab('login');
}

// ─── GOOGLE OAUTH ────────────────────────────────────────────────────────────

async function signInWithGoogle() {
  const returnTo = getReturnTo();
  const { error } = await getClient().auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/auth-callback.html?returnTo=${encodeURIComponent(returnTo)}`,
    },
  });
  if (error) showGlobalError(friendlyError(error.message));
}

// ─── FORGOT PASSWORD ─────────────────────────────────────────────────────────

async function handleForgot(event) {
  event.preventDefault();
  const email = document.getElementById('inputForgotEmail').value.trim();
  const errEl = document.getElementById('errorForgot');
  const sucEl = document.getElementById('forgotSuccess');

  errEl.style.display = 'none';
  sucEl.style.display = 'none';

  if (!validateEmail(email)) {
    errEl.textContent = '请输入有效的邮箱地址';
    errEl.style.display = 'block';
    return;
  }

  const { error } = await getClient().auth.resetPasswordForEmail(email, {
    redirectTo: `${location.origin}/auth.html?mode=reset`,
  });

  if (error) {
    errEl.textContent = friendlyError(error.message);
    errEl.style.display = 'block';
  } else {
    sucEl.style.display = 'block';
  }
}

// ─── REDIRECT LOGIC ──────────────────────────────────────────────────────────

function getReturnTo() {
  const params = new URLSearchParams(location.search);
  return params.get('returnTo') || '/index.html';
}

function redirectAfterAuth() {
  location.href = getReturnTo();
}

// ─── UI HELPERS ──────────────────────────────────────────────────────────────

function setLoading(on) {
  const btn     = document.getElementById('btnSubmit');
  const text    = document.getElementById('btnSubmitText');
  const spinner = document.getElementById('btnSpinner');
  if (!btn) return;
  btn.disabled = on;
  text.classList.toggle('hidden', on);
  spinner.classList.toggle('hidden', !on);
}

function showFieldError(errorId, groupId, message) {
  const el = document.getElementById(errorId);
  const gr = document.getElementById(groupId);
  if (el) el.textContent = message;
  if (gr) gr.classList.add('has-error');
}

function showGlobalError(message) {
  const el = document.getElementById('errorGlobal');
  if (!el) return;
  el.textContent = message;
  el.style.display = 'block';
}

function clearErrors() {
  ['errorEmail','errorPassword','errorConfirm','errorGlobal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.style.display = ''; }
  });
  ['groupEmail','groupPassword','groupConfirm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('has-error');
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Translate Supabase error messages to friendly Chinese.
 */
function friendlyError(msg) {
  if (!msg) return '发生未知错误，请稍后重试';
  if (msg.includes('Invalid login credentials'))  return '邮箱或密码不正确';
  if (msg.includes('Email not confirmed'))        return '请先验证邮箱后再登录';
  if (msg.includes('User already registered'))    return '该邮箱已注册，请直接登录';
  if (msg.includes('Password should be'))         return '密码至少需要 8 位';
  if (msg.includes('rate limit'))                 return '操作太频繁，请稍后再试';
  if (msg.includes('network'))                    return '网络错误，请检查网络后重试';
  return msg;
}

// ─── TOAST (standalone, no dependency on other JS files) ────────────────────

function showToast(message, type = 'default', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = {
    success: `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`,
    error:   `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>`,
    default: `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`,
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${icons[type] || icons.default}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.remove(), duration + 500);
}

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  // If this is the OAuth callback page or a password reset, handle it:
  const params = new URLSearchParams(location.search);
  const mode   = params.get('mode');

  if (mode === 'reset') {
    // Supabase will have set the session from the URL hash after redirect
    // Show a reset-password form (simple implementation: just show the new-password form)
    switchTab('register'); // reuse form, override labels
    document.getElementById('btnSubmitText').textContent = '设置新密码';
    document.getElementById('authTabs').classList.add('hidden');
    return;
  }

  // If user is already logged in, skip the auth page
  const session = await getSession();
  if (session) redirectAfterAuth();
})();
