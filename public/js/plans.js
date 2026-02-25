/**
 * plans.js — Training plans page
 *
 * Renders all 4 preset plans, shows which one is active,
 * handles plan selection (with auth gate + switch confirmation).
 */

let allPlans       = [];
let userPlanRow    = null;  // current user's active plan row from Supabase
let pendingPlanId  = null;  // plan user wants to switch to (pending confirmation)

const LEVEL_LABELS = { beginner: '新手', intermediate: '进阶' };

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  // Nav 失败不阻断计划数据加载
  renderNavActions().catch(() => {
    const el = document.getElementById('navActions');
    if (el) el.innerHTML = `<a href="/auth.html" class="btn btn-secondary btn-sm">登录</a>`;
  });

  const [plans] = await Promise.all([
    loadPlans(),
    loadUserPlanIfLoggedIn(),
  ]);

  allPlans = plans;

  document.getElementById('skeletonGrid').classList.add('hidden');
  const grid = document.getElementById('planGrid');
  grid.classList.remove('hidden');
  grid.style.display = 'flex';

  renderActiveBanner();
  renderPlanCards();

  track('page_view', { page: 'plans' });
})();

// ─── NAV ─────────────────────────────────────────────────────────────────────

async function renderNavActions() {
  const el = document.getElementById('navActions');
  if (!el) return;

  let session = null;
  try { session = await getSession(); } catch (_) {}

  if (session) {
    const initial = (session.user.email || '?').charAt(0).toUpperCase();
    el.innerHTML = `
      <div style="
        width:32px;height:32px;border-radius:50%;
        background:var(--color-accent-dim);border:1px solid var(--color-accent);
        color:var(--color-accent);font-weight:var(--weight-bold);font-size:var(--text-sm);
        display:flex;align-items:center;justify-content:center;cursor:pointer"
        onclick="signOut()" title="退出登录">
        ${initial}
      </div>`;
  } else {
    el.innerHTML = `<a href="/auth.html" class="btn btn-secondary btn-sm">登录</a>`;
  }
}

// ─── LOAD USER PLAN ──────────────────────────────────────────────────────────

async function loadUserPlanIfLoggedIn() {
  try {
    const session = await getSession();
    if (!session) return;
    userPlanRow = await getUserPlan();
  } catch (_) {
    userPlanRow = null;
  }
}

// ─── ACTIVE PLAN BANNER ──────────────────────────────────────────────────────

async function renderActiveBanner() {
  const banner = document.getElementById('activePlanBanner');
  if (!userPlanRow) { banner.classList.add('hidden'); return; }

  const plan = allPlans.find(p => p.id === userPlanRow.plan_id);
  if (!plan) { banner.classList.add('hidden'); return; }

  document.getElementById('activePlanName').textContent = plan.name;
  document.getElementById('activePlanProgress').textContent =
    `第 ${userPlanRow.current_week} 周 · 第 ${userPlanRow.current_day} 天`;
  banner.classList.remove('hidden');
}

// ─── PLAN CARDS ──────────────────────────────────────────────────────────────

function renderPlanCards() {
  const grid = document.getElementById('planGrid');
  grid.innerHTML = allPlans.map(plan => planCardHTML(plan)).join('');
}

function planCardHTML(plan) {
  const isActive  = userPlanRow?.plan_id === plan.id;
  const levelText = LEVEL_LABELS[plan.level] || plan.level;

  const equipmentBadges = (plan.equipment || [])
    .map(eq => `<span class="tag tag-default">${EQUIPMENT_LABELS[eq] || eq}</span>`)
    .join('');

  const progressHTML = isActive
    ? `<span style="color:var(--color-accent);font-size:var(--text-sm);font-weight:var(--weight-semi)">
         ● 进行中 · 第${userPlanRow.current_week}周
       </span>`
    : `<span class="tag tag-default">${levelText}</span>`;

  return `
    <div class="card plan-card ${isActive ? 'active-plan' : ''}" id="planCard-${plan.id}" onclick="showPlanDetail('${plan.id}')" style="cursor:pointer">
      <div class="plan-card-header">
        <div style="flex:1">
          <div class="flex items-center gap-2" style="margin-bottom:var(--space-2)">
            <h2 class="plan-card-title">${plan.name}</h2>
          </div>
          <p class="plan-card-tagline">${plan.tagline}</p>
        </div>
        <div>${progressHTML}</div>
      </div>

      <div class="plan-card-stats">
        <div class="plan-stat">
          <span class="plan-stat-value">${plan.frequency}</span>
          <span class="plan-stat-label">天/周</span>
        </div>
        <div class="plan-stat">
          <span class="plan-stat-value">${plan.duration_minutes}</span>
          <span class="plan-stat-label">分钟/次</span>
        </div>
        <div class="plan-stat">
          <span class="plan-stat-value">${plan.total_weeks}</span>
          <span class="plan-stat-label">周</span>
        </div>
      </div>

      <div class="card-footer" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--space-2)">
        <div class="flex gap-2" style="flex-wrap:wrap">${equipmentBadges}</div>
        <div class="flex gap-2">
          <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();showPlanDetail('${plan.id}')">查看详情</button>
          ${isActive
            ? `<a href="/today.html" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">今日训练 →</a>`
            : `<button class="btn btn-primary btn-sm" onclick="event.stopPropagation();handleSelectPlan('${plan.id}')">选择此计划</button>`
          }
        </div>
      </div>
    </div>`;
}

// ─── SELECT PLAN ─────────────────────────────────────────────────────────────

async function handleSelectPlan(planId) {
  // 1. Gate: must be logged in
  const session = await getSession();
  if (!session) {
    const returnTo = encodeURIComponent('/plans.html');
    location.href = `/auth.html?returnTo=${returnTo}`;
    return;
  }

  // 2. If user already has a DIFFERENT active plan, confirm switch
  if (userPlanRow && userPlanRow.plan_id !== planId) {
    pendingPlanId = planId;
    openModal('confirmModal');
    return;
  }

  // 3. No existing plan, or same plan — just save
  await doSelectPlan(planId);
}

async function confirmSwitch() {
  if (!pendingPlanId) return;
  closeModal();
  await doSelectPlan(pendingPlanId);
  pendingPlanId = null;
}

async function doSelectPlan(planId) {
  const btn = document.querySelector(`#planCard-${planId} .btn-primary`);
  if (btn) { btn.disabled = true; btn.textContent = '保存中…'; }

  try {
    userPlanRow = await saveUserPlan(planId);
    showToast('计划已设置，开始训练吧！', 'success');
    track('plan_select', { plan_id: planId });

    // Re-render cards + banner to reflect new active plan
    renderActiveBanner();
    renderPlanCards();
  } catch (err) {
    console.error(err);
    showToast('保存失败，请重试', 'error');
    if (btn) { btn.disabled = false; btn.textContent = '选择此计划'; }
  }
}

// ─── PLAN DETAIL MODAL ───────────────────────────────────────────────────────

async function showPlanDetail(planId) {
  const plan = allPlans.find(p => p.id === planId);
  if (!plan) return;

  document.getElementById('detailModalTitle').textContent = plan.name;

  // 加载动作库以解析名称（已有缓存则直接使用）
  const exerciseList = await loadExercises();
  const exMap = Object.fromEntries(exerciseList.map(ex => [ex.id, ex]));

  // Build schedule HTML
  const scheduleHTML = plan.schedule.map(day => {
    const exRows = day.exercises.map(item => {
      const ex = exMap[item.exercise_id];
      const exName = ex ? ex.name.zh : item.exercise_id;
      return `
      <tr>
        <td style="color:var(--color-text-secondary)">${exName}</td>
        <td style="text-align:center">${item.sets}</td>
        <td style="text-align:center">${item.reps}</td>
        <td style="text-align:center;color:var(--color-text-muted)">${item.rest_seconds}s</td>
      </tr>`;
    }).join('');

      return `
      <div style="margin-bottom:var(--space-5)">
        <p style="font-weight:var(--weight-semi);margin-bottom:var(--space-3)">${day.name}</p>
        <table class="sets-reps-table">
          <thead>
            <tr>
              <th>动作</th><th style="text-align:center">组</th>
              <th style="text-align:center">次数</th><th style="text-align:center">休息</th>
            </tr>
          </thead>
          <tbody>${exRows}</tbody>
        </table>
      </div>`;
  }).join('');

  document.getElementById('detailModalBody').innerHTML = `
    <p style="color:var(--color-text-secondary);font-size:var(--text-sm);line-height:1.7;margin-bottom:var(--space-5)">
      ${plan.description}
    </p>
    ${scheduleHTML}
    <div style="padding-top:var(--space-3)">
      ${userPlanRow?.plan_id === plan.id
        ? `<a href="/today.html" class="btn btn-primary btn-full">今日训练 →</a>`
        : `<button class="btn btn-primary btn-full" onclick="closeDetailModal();handleSelectPlan('${plan.id}')">
             选择此计划
           </button>`
      }
    </div>`;

  openModal('detailModal');
  track('plan_detail_view', { plan_id: planId });
}

function closeDetailModal() { closeModal('detailModal'); }

// ─── MODAL HELPERS ────────────────────────────────────────────────────────────

function openModal(id = 'confirmModal') {
  document.getElementById(id)?.classList.add('open');
}

function closeModal(id = 'confirmModal') {
  document.getElementById(id)?.classList.remove('open');
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});
