/**
 * index.js — Home page: exercise library with filter + search
 */

let allExercises = [];
let activePattern = 'all';
let searchQuery   = '';

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  // Nav 失败不阻断数据加载
  renderNavActions().catch(() => {
    const el = document.getElementById('navActions');
    if (el) el.innerHTML = `<a href="/auth.html" class="btn btn-secondary btn-sm">登录</a>`;
  });
  await loadAndRender();
  track('page_view', { page: 'index' });
})();

// ─── NAV ─────────────────────────────────────────────────────────────────────

async function renderNavActions() {
  const el = document.getElementById('navActions');
  if (!el) return;

  let session = null;
  try { session = await getSession(); } catch (_) {}

  if (session) {
    const email = session.user.email || '';
    const initial = email.charAt(0).toUpperCase();
    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:var(--space-3)">
        <div style="
          width:32px;height:32px;border-radius:50%;
          background:var(--color-accent-dim);border:1px solid var(--color-accent);
          color:var(--color-accent);font-weight:var(--weight-bold);font-size:var(--text-sm);
          display:flex;align-items:center;justify-content:center;cursor:pointer"
          onclick="signOut()" title="退出登录">
          ${initial}
        </div>
      </div>`;
  } else {
    el.innerHTML = `
      <a href="/auth.html" class="btn btn-secondary btn-sm">登录</a>`;
  }
}

// ─── LOAD DATA ────────────────────────────────────────────────────────────────

async function loadAndRender() {
  try {
    allExercises = await loadExercises();
    document.getElementById('skeletonGrid').classList.add('hidden');
    document.getElementById('exerciseGrid').classList.remove('hidden');
    renderList();
  } catch (err) {
    console.error(err);
    document.getElementById('skeletonGrid').classList.add('hidden');
    showToast('加载失败，请刷新重试', 'error');
  }
}

// ─── FILTER & SEARCH ─────────────────────────────────────────────────────────

function setFilter(pattern) {
  activePattern = pattern;
  searchQuery   = '';

  const input = document.getElementById('searchInput');
  if (input) input.value = '';

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pattern === pattern);
  });

  renderList();
  track('filter', { pattern });
}

function handleSearch(value) {
  searchQuery   = value.trim();
  activePattern = 'all';

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pattern === 'all');
  });

  renderList();
}

function resetFilters() {
  activePattern = 'all';
  searchQuery   = '';

  const input = document.getElementById('searchInput');
  if (input) input.value = '';

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pattern === 'all');
  });

  renderList();
}

function getFiltered() {
  return allExercises.filter(e => {
    if (activePattern !== 'all' && e.movement_pattern !== activePattern) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!e.name.zh.toLowerCase().includes(q) &&
          !e.name.en.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

// ─── RENDER ──────────────────────────────────────────────────────────────────

function renderList() {
  const exercises = getFiltered();
  const grid      = document.getElementById('exerciseGrid');
  const empty     = document.getElementById('emptyState');
  const countEl   = document.getElementById('resultCount');

  if (!grid) return;

  if (exercises.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    if (countEl) countEl.textContent = '';
    return;
  }

  empty.classList.add('hidden');
  grid.classList.remove('hidden');

  const total    = allExercises.length;
  const filtered = exercises.length;
  if (countEl) {
    countEl.textContent = filtered < total
      ? `${filtered} / ${total} 个动作`
      : `共 ${total} 个动作`;
  }

  grid.innerHTML = exercises.map(e => exerciseCardHTML(e)).join('');
}

function exerciseCardHTML(e) {
  const patternLabel    = PATTERN_LABELS[e.movement_pattern] || e.movement_pattern;
  const primaryMuscles  = e.muscles.primary.slice(0, 2).join(' · ');

  // Difficulty dots HTML
  const dots = Array.from({ length: 5 }, (_, i) => `<span class="difficulty-dot"></span>`).join('');

  // Thumbnail: show video poster if available, else coloured placeholder
  const thumbContent = e.videos?.side
    ? `<video src="${e.videos.side}" muted playsinline preload="none"
              style="width:100%;height:100%;object-fit:cover"></video>`
    : `<div style="width:100%;height:100%;background:var(--color-surface-2);
                   display:flex;align-items:center;justify-content:center">
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
              style="width:28px;height:28px;color:var(--color-text-muted)">
           <path stroke-linecap="round" stroke-linejoin="round"
                 d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
           <path stroke-linecap="round" stroke-linejoin="round"
                 d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z"/>
         </svg>
       </div>`;

  return `
    <div class="card card-clickable exercise-card"
         onclick="goToExercise('${e.id}')"
         role="link" tabindex="0"
         onkeydown="if(event.key==='Enter')goToExercise('${e.id}')">
      <div class="exercise-card-info">
        <h3>
          ${e.name.zh}
          <span>${e.name.en}</span>
        </h3>
        <div class="exercise-card-meta">
          <span class="tag tag-accent">${patternLabel}</span>
          <span class="tag tag-default">${primaryMuscles}</span>
          <span class="difficulty" data-level="${e.difficulty}">${dots}</span>
        </div>
      </div>
      <div class="exercise-card-thumb">
        ${thumbContent}
      </div>
    </div>`;
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

function goToExercise(id) {
  track('exercise_open', { exercise_id: id });
  location.href = `/exercise.html#${id}`;
}
