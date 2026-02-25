/**
 * data.js — Central data layer
 *
 * Responsibilities:
 *  1. Load & cache static JSON (exercises, plans)
 *  2. Query helpers for static data (getExercise, getPlan, filterExercises…)
 *  3. Supabase read/write for user data (getUserPlan, saveUserPlan, saveCheckin, getCheckins)
 *  4. Re-export auth helpers so other pages only need one <script> tag
 *
 * Usage: include AFTER the Supabase CDN script and AFTER auth.js
 *   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
 *   <script src="/js/auth.js"></script>
 *   <script src="/js/data.js"></script>
 */

// ─── STATIC DATA CACHE ───────────────────────────────────────────────────────

let _exercises = null;   // Array<Exercise>
let _plans     = null;   // Array<Plan>

/**
 * Fetch and cache exercises.json. Subsequent calls return cached data.
 * @returns {Promise<Exercise[]>}
 */
async function loadExercises() {
  if (_exercises) return _exercises;
  const res = await fetch('/data/exercises.json');
  if (!res.ok) throw new Error('Failed to load exercises.json');
  _exercises = await res.json();
  return _exercises;
}

/**
 * Fetch and cache plans.json.
 * @returns {Promise<Plan[]>}
 */
async function loadPlans() {
  if (_plans) return _plans;
  const res = await fetch('/data/plans.json');
  if (!res.ok) throw new Error('Failed to load plans.json');
  _plans = await res.json();
  return _plans;
}

/**
 * Load both static datasets in parallel.
 * @returns {Promise<{exercises: Exercise[], plans: Plan[]}>}
 */
async function loadAll() {
  const [exercises, plans] = await Promise.all([loadExercises(), loadPlans()]);
  return { exercises, plans };
}

// ─── EXERCISE QUERIES ────────────────────────────────────────────────────────

/**
 * Get a single exercise by id.
 * @param {string} id
 * @returns {Promise<Exercise|undefined>}
 */
async function getExercise(id) {
  const exercises = await loadExercises();
  return exercises.find(e => e.id === id);
}

/**
 * Get multiple exercises by id list (preserves order).
 * @param {string[]} ids
 * @returns {Promise<Exercise[]>}
 */
async function getExercises(ids) {
  const exercises = await loadExercises();
  const map = Object.fromEntries(exercises.map(e => [e.id, e]));
  return ids.map(id => map[id]).filter(Boolean);
}

/**
 * Filter exercises by movement_pattern, equipment, difficulty range.
 *
 * @param {Object} opts
 * @param {string}   [opts.pattern]          - movement_pattern to filter by
 * @param {string}   [opts.equipment]        - must include this equipment item
 * @param {number}   [opts.maxDifficulty]    - inclusive upper bound
 * @param {string}   [opts.query]            - free-text search on zh name
 * @returns {Promise<Exercise[]>}
 */
async function filterExercises({ pattern, equipment, maxDifficulty, query } = {}) {
  const exercises = await loadExercises();
  return exercises.filter(e => {
    if (pattern && e.movement_pattern !== pattern) return false;
    if (equipment && !e.equipment.includes(equipment)) return false;
    if (maxDifficulty != null && e.difficulty > maxDifficulty) return false;
    if (query) {
      const q = query.toLowerCase();
      if (!e.name.zh.toLowerCase().includes(q) &&
          !e.name.en.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

/**
 * Get all unique movement patterns from exercises.
 * @returns {Promise<string[]>}
 */
async function getMovementPatterns() {
  const exercises = await loadExercises();
  return [...new Set(exercises.map(e => e.movement_pattern))];
}

// ─── PLAN QUERIES ────────────────────────────────────────────────────────────

/**
 * Get a single plan by id.
 * @param {string} id
 * @returns {Promise<Plan|undefined>}
 */
async function getPlan(id) {
  const plans = await loadPlans();
  return plans.find(p => p.id === id);
}

/**
 * Get a specific day from a plan.
 * @param {string} planId
 * @param {number} dayIndex  - 1-based day number within the plan's schedule
 * @returns {Promise<PlanDay|undefined>}
 */
async function getPlanDay(planId, dayIndex) {
  const plan = await getPlan(planId);
  if (!plan) return undefined;
  return plan.schedule.find(d => d.day_index === dayIndex);
}

/**
 * Get exercises for a given plan day, with full exercise objects resolved.
 * @param {string} planId
 * @param {number} dayIndex
 * @returns {Promise<Array<{exercise: Exercise, sets: number, reps: string, rest_seconds: number}>>}
 */
async function getPlanDayExercises(planId, dayIndex) {
  const day = await getPlanDay(planId, dayIndex);
  if (!day) return [];

  const exercises = await loadExercises();
  const map = Object.fromEntries(exercises.map(e => [e.id, e]));

  return day.exercises
    .map(item => ({
      exercise:     map[item.exercise_id],
      sets:         item.sets,
      reps:         item.reps,
      rest_seconds: item.rest_seconds,
    }))
    .filter(item => item.exercise); // drop any broken ids
}

// ─── SUPABASE USER DATA ──────────────────────────────────────────────────────
// These functions require the user to be signed in.

/**
 * Get the current user's active plan row from Supabase.
 * Returns null if not logged in or no plan selected.
 * @returns {Promise<UserPlanRow|null>}
 */
async function getUserPlan() {
  const user = await getUser();
  if (!user) return null;

  const { data, error } = await getClient()
    .from('user_plans')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (error && error.code !== 'PGRST116') {
    // PGRST116 = "no rows found", which is fine
    console.error('getUserPlan error:', error);
  }
  return data || null;
}

/**
 * Set (upsert) the user's active plan.
 * Resets week and day progress to 1 if plan changes.
 *
 * @param {string} planId
 * @returns {Promise<UserPlanRow>}
 */
async function saveUserPlan(planId) {
  const user = await getUser();
  if (!user) throw new Error('Not authenticated');

  const existing = await getUserPlan();
  const isNewPlan = !existing || existing.plan_id !== planId;

  const row = {
    user_id:      user.id,
    plan_id:      planId,
    current_week: isNewPlan ? 1 : existing.current_week,
    current_day:  isNewPlan ? 1 : existing.current_day,
  };

  const { data, error } = await getClient()
    .from('user_plans')
    .upsert(row, { onConflict: 'user_id' })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Advance the user's day/week pointer after a completed workout.
 * Wraps around the plan's schedule length.
 *
 * @returns {Promise<UserPlanRow>}
 */
async function advanceUserDay() {
  const user    = await getUser();
  if (!user) throw new Error('Not authenticated');

  const userPlan = await getUserPlan();
  if (!userPlan) throw new Error('No active plan');

  const plan = await getPlan(userPlan.plan_id);
  if (!plan) throw new Error('Plan not found');

  const totalDays  = plan.schedule.length;
  let nextDay  = userPlan.current_day + 1;
  let nextWeek = userPlan.current_week;

  if (nextDay > totalDays) {
    nextDay  = 1;
    nextWeek = userPlan.current_week + 1;
  }

  const { data, error } = await getClient()
    .from('user_plans')
    .update({ current_week: nextWeek, current_day: nextDay })
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Save a completed workout check-in.
 *
 * @param {Object} opts
 * @param {string}   opts.planId
 * @param {number}   opts.week
 * @param {number}   opts.day
 * @param {string[]} opts.completedExercises  - array of exercise_id strings
 * @returns {Promise<CheckinRow>}
 */
async function saveCheckin({ planId, week, day, completedExercises }) {
  const user = await getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await getClient()
    .from('checkins')
    .upsert({
      user_id:             user.id,
      plan_id:             planId,
      week,
      day,
      completed_exercises: completedExercises,
      completed_at:        new Date().toISOString(),
    }, { onConflict: 'user_id,plan_id,week,day' })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get all check-ins for the current user, newest first.
 * @param {number} [limit=60]
 * @returns {Promise<CheckinRow[]>}
 */
async function getCheckins(limit = 60) {
  const user = await getUser();
  if (!user) return [];

  const { data, error } = await getClient()
    .from('checkins')
    .select('*')
    .eq('user_id', user.id)
    .order('completed_at', { ascending: false })
    .limit(limit);

  if (error) { console.error('getCheckins error:', error); return []; }
  return data || [];
}

/**
 * Get check-ins for a specific plan.
 * @param {string} planId
 * @returns {Promise<CheckinRow[]>}
 */
async function getCheckinsByPlan(planId) {
  const user = await getUser();
  if (!user) return [];

  const { data, error } = await getClient()
    .from('checkins')
    .select('*')
    .eq('user_id', user.id)
    .eq('plan_id', planId)
    .order('completed_at', { ascending: false });

  if (error) { console.error('getCheckinsByPlan error:', error); return []; }
  return data || [];
}

/**
 * Check if a specific (plan, week, day) has already been checked in.
 * @returns {Promise<boolean>}
 */
async function hasCheckin(planId, week, day) {
  const user = await getUser();
  if (!user) return false;

  const { data } = await getClient()
    .from('checkins')
    .select('id')
    .eq('user_id', user.id)
    .eq('plan_id', planId)
    .eq('week',    week)
    .eq('day',     day)
    .single();

  return !!data;
}

// ─── ANALYTICS TRACKING ──────────────────────────────────────────────────────

/**
 * Fire-and-forget event tracking via Cloudflare Worker.
 * Silently swallows errors so it never breaks the user experience.
 *
 * @param {string} event  - e.g. 'page_view', 'video_play', 'plan_select'
 * @param {Object} props  - arbitrary key/value metadata
 */
function track(event, props = {}) {
  const payload = {
    event,
    path:      location.pathname,
    referrer:  document.referrer || '',
    ts:        Date.now(),
    ...props,
  };
  // Use sendBeacon so it works even on page unload
  const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
  if (!navigator.sendBeacon('/api/track', blob)) {
    // Fallback: best-effort fetch, ignore errors
    fetch('/api/track', { method: 'POST', body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' }, keepalive: true })
      .catch(() => {});
  }
}

// ─── UI UTILITIES (shared across pages) ─────────────────────────────────────

/**
 * Show a toast notification. Reads #toastContainer in the page.
 * @param {string} message
 * @param {'default'|'success'|'error'} type
 * @param {number} [duration=3000]
 */
function showToast(message, type = 'default', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = {
    success: `<svg viewBox="0 0 20 20" fill="currentColor" style="width:18px;height:18px"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`,
    error:   `<svg viewBox="0 0 20 20" fill="currentColor" style="width:18px;height:18px"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>`,
    default: `<svg viewBox="0 0 20 20" fill="currentColor" style="width:18px;height:18px"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`,
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${icons[type] || icons.default}<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration + 500);
}

/**
 * Render 5 difficulty dots into an element.
 * @param {HTMLElement} el
 * @param {number} level  1–5
 */
function renderDifficulty(el, level) {
  el.setAttribute('data-level', level);
  el.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="difficulty-dot"></span>`
  ).join('');
}

/**
 * Format a date as a locale-friendly Chinese string.
 * @param {string|Date} dateish
 * @returns {string}  e.g. "2月24日 周二"
 */
function formatDate(dateish) {
  const d = new Date(dateish);
  const month = d.getMonth() + 1;
  const day   = d.getDate();
  const weekdays = ['周日','周一','周二','周三','周四','周五','周六'];
  return `${month}月${day}日 ${weekdays[d.getDay()]}`;
}

/**
 * Format seconds as mm:ss.
 * @param {number} seconds
 * @returns {string}
 */
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Calculate the user's current streak (consecutive days with a check-in).
 * @param {CheckinRow[]} checkins  - sorted descending by completed_at
 * @returns {number}
 */
function calcStreak(checkins) {
  if (!checkins.length) return 0;

  let streak     = 0;
  let cursor     = new Date();
  cursor.setHours(0, 0, 0, 0);

  const dayMs = 86400000;
  const dates = checkins.map(c => {
    const d = new Date(c.completed_at);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  });
  const uniqueDates = [...new Set(dates)].sort((a, b) => b - a);

  for (const ts of uniqueDates) {
    const diff = cursor.getTime() - ts;
    if (diff <= dayMs) {
      streak++;
      cursor = new Date(ts);
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Movement pattern display names (Chinese).
 */
const PATTERN_LABELS = {
  'squat':            '深蹲',
  'hinge':            '髋铰链',
  'horizontal-push':  '水平推',
  'vertical-push':    '垂直推',
  'horizontal-pull':  '水平拉',
  'vertical-pull':    '垂直拉',
  'core':             '核心',
};

/**
 * Equipment display names (Chinese).
 */
const EQUIPMENT_LABELS = {
  'bodyweight':     '自体重',
  'dumbbell':       '哑铃',
  'barbell':        '杠铃',
  'cable-machine':  '绳索',
  'bench':          '凳子',
  'pull-up-bar':    '单杠',
  'squat-rack':     '深蹲架',
  'rack':           '卧推架',
  'kettlebell':     '壶铃',
  'ab-wheel':       '腹轮',
  'resistance-band':'弹力带',
};
