/**
 * history.js — Checkin history page
 *
 * Renders:
 *  - Stats: total checkins, current streak, weeks persisted
 *  - 10-week calendar heatmap
 *  - Reverse-chronological checkin list with detail
 */

const PLAN_NAME_CACHE = {};

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  const session = await requireAuth();
  renderNavActions(session);

  try {
    const [checkins, plans] = await Promise.all([
      getCheckins(200),
      loadPlans(),
    ]);

    // Build plan name lookup
    plans.forEach(p => { PLAN_NAME_CACHE[p.id] = p.name; });

    renderStats(checkins);
    renderCalendar(checkins);
    renderCheckinList(checkins);

    document.getElementById('skeletonView').classList.add('hidden');
    document.getElementById('historyView').classList.remove('hidden');

  } catch (err) {
    console.error(err);
    showToast('加载失败，请刷新重试', 'error');
    document.getElementById('skeletonView').classList.add('hidden');
  }

  track('page_view', { page: 'history' });
})();

// ─── NAV ─────────────────────────────────────────────────────────────────────

function renderNavActions(session) {
  const el = document.getElementById('navActions');
  if (!el || !session) return;
  const initial = (session.user.email || '?').charAt(0).toUpperCase();
  el.innerHTML = `
    <div style="
      width:32px;height:32px;border-radius:50%;
      background:var(--color-accent-dim);border:1px solid var(--color-accent);
      color:var(--color-accent);font-weight:var(--weight-bold);font-size:var(--text-sm);
      display:flex;align-items:center;justify-content:center;cursor:pointer"
      onclick="signOut()" title="退出登录">${initial}</div>`;
}

// ─── STATS ───────────────────────────────────────────────────────────────────

function renderStats(checkins) {
  const total  = checkins.length;
  const streak = calcStreak(checkins);

  // Count distinct ISO-week numbers that have at least one checkin
  const weekSet = new Set(checkins.map(c => {
    const d = new Date(c.completed_at);
    // ISO week: year + week number
    const jan1 = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil(((d - jan1) / 86400000 + jan1.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
  }));

  document.getElementById('statTotal').textContent  = total;
  document.getElementById('statStreak').textContent = streak;
  document.getElementById('statWeeks').textContent  = weekSet.size;
}

// ─── CALENDAR HEATMAP ────────────────────────────────────────────────────────

function renderCalendar(checkins) {
  const grid = document.getElementById('calendarGrid');
  if (!grid) return;

  // Build a Set of date strings (YYYY-MM-DD) that have a checkin
  const checkinDates = new Set(
    checkins.map(c => c.completed_at.slice(0, 10))
  );

  // We show 10 full weeks (70 days), ending today
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Start from the most recent Sunday that gives us 70 cells
  const endDay   = new Date(today);
  // end on upcoming Saturday
  endDay.setDate(today.getDate() + (6 - today.getDay()));

  const startDay = new Date(endDay);
  startDay.setDate(endDay.getDate() - 69); // 70 days total

  // Calendar range label
  const rangeEl = document.getElementById('calendarRange');
  if (rangeEl) {
    rangeEl.textContent =
      `${startDay.getMonth()+1}/${startDay.getDate()} – ${endDay.getMonth()+1}/${endDay.getDate()}`;
  }

  const cells = [];
  const cursor = new Date(startDay);
  while (cursor <= endDay) {
    const iso   = cursor.toISOString().slice(0, 10);
    const isToday   = iso === today.toISOString().slice(0, 10);
    const hasCheckin = checkinDates.has(iso);
    const isFuture  = cursor > today;

    const title = `${cursor.getMonth()+1}月${cursor.getDate()}日${hasCheckin ? ' · 已打卡' : ''}`;

    cells.push(`
      <div class="calendar-day ${hasCheckin ? 'has-checkin' : ''} ${isToday ? 'today' : ''}"
           style="${isFuture ? 'opacity:0.3' : ''}"
           title="${title}">
        ${isToday ? `<span style="font-size:9px;font-weight:700">${cursor.getDate()}</span>` : ''}
      </div>`);

    cursor.setDate(cursor.getDate() + 1);
  }

  grid.innerHTML = cells.join('');
}

// ─── CHECKIN LIST ────────────────────────────────────────────────────────────

function renderCheckinList(checkins) {
  const list  = document.getElementById('checkinList');
  const empty = document.getElementById('emptyCheckins');
  const label = document.getElementById('checkinCountLabel');

  if (!checkins.length) {
    list.classList.add('hidden');
    empty.classList.remove('hidden');
    if (label) label.textContent = '';
    return;
  }

  if (label) label.textContent = `共 ${checkins.length} 次`;

  // Group by month for section headers
  let lastMonth = '';
  const rows = checkins.map(c => {
    const d = new Date(c.completed_at);
    const monthKey = `${d.getFullYear()}年${d.getMonth()+1}月`;
    const isNewMonth = monthKey !== lastMonth;
    lastMonth = monthKey;

    const planName = PLAN_NAME_CACHE[c.plan_id] || c.plan_id;
    const exCount  = (c.completed_exercises || []).length;
    const dateStr  = formatDate(c.completed_at);
    const weekdays = ['周日','周一','周二','周三','周四','周五','周六'];

    const monthHeader = isNewMonth
      ? `<p style="font-size:var(--text-xs);color:var(--color-text-muted);
                   text-transform:uppercase;letter-spacing:0.06em;
                   margin:var(--space-4) 0 var(--space-2);
                   ${lastMonth === monthKey && isNewMonth ? '' : ''}">${monthKey}</p>`
      : '';

    return `
      ${monthHeader}
      <div class="history-checkin-item">
        <span class="checkin-dot"></span>
        <div style="flex:1;min-width:0">
          <p style="font-size:var(--text-sm);font-weight:var(--weight-medium)">${dateStr}</p>
          <p class="checkin-date">${planName} · ${exCount} 个动作</p>
        </div>
        <span class="tag tag-muscle" style="flex-shrink:0">第${c.week}周·D${c.day}</span>
      </div>`;
  });

  list.innerHTML = rows.join('');
}
