/**
 * exercise.js — Exercise detail page
 *
 * Reads ?id= from the URL, loads the exercise from exercises.json,
 * renders all sections, handles angle switching and video tracking.
 */

let currentExercise = null;
let currentAngle    = 'side';   // 'side' | 'front'

const GOAL_LABELS = {
  strength:    '力量',
  hypertrophy: '增肌',
  endurance:   '耐力',
};

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  const id = new URLSearchParams(location.search).get('id') || location.hash.slice(1);

  if (!id) {
    showError();
    return;
  }

  try {
    const exercise = await getExercise(id);
    if (!exercise) { showError(); return; }

    currentExercise = exercise;

    // Update page title
    document.title = `${exercise.name.zh} · FitGuide`;

    renderAll(exercise);

    document.getElementById('skeletonView').classList.add('hidden');
    document.getElementById('exerciseView').classList.remove('hidden');

    track('exercise_view', { exercise_id: id, name: exercise.name.zh });
  } catch (err) {
    console.error(err);
    showError();
  }
})();

// ─── RENDER ALL ───────────────────────────────────────────────────────────────

function renderAll(e) {
  renderVideo(e);
  renderTitle(e);
  renderMuscles(e);
  renderKeyPoints(e);
  renderMistakes(e);
  renderBreathing(e);
  renderSetsReps(e);
  renderRelated(e);
}

// ─── VIDEO ────────────────────────────────────────────────────────────────────

function renderVideo(e) {
  const hasSide  = !!e.videos?.side;
  const hasFront = !!e.videos?.front;

  // Hide angle tabs if only one view available
  const tabFront = document.getElementById('tabFront');
  const tabSide  = document.getElementById('tabSide');
  if (!hasSide)  tabSide.classList.add('hidden');
  if (!hasFront) tabFront.classList.add('hidden');
  if (!hasSide && !hasFront) {
    document.getElementById('angleTabs').classList.add('hidden');
  }

  // Pick initial angle
  currentAngle = hasSide ? 'side' : (hasFront ? 'front' : null);

  renderVideoPlayer(e, currentAngle);
}

function renderVideoPlayer(e, angle) {
  const container = document.getElementById('videoContainer');
  const url = angle ? e.videos?.[angle] : null;

  if (url) {
    container.innerHTML = `
      <video
        src="${url}"
        controls
        playsinline
        loop
        preload="metadata"
        style="width:100%;display:block;max-height:70vh;object-fit:contain;background:#000"
        onplay="handleVideoPlay('${angle}')"
        onerror="handleVideoError()"
      ></video>`;
  } else {
    showVideoPlaceholder(container);
  }
}

function handleVideoError() {
  showVideoPlaceholder(document.getElementById('videoContainer'));
}

function showVideoPlaceholder(container) {
  container.innerHTML = `
    <div class="video-placeholder" style="aspect-ratio:16/9">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z"/>
      </svg>
      <span>视频正在制作中…</span>
    </div>`;
}

function switchAngle(angle) {
  if (!currentExercise) return;
  currentAngle = angle;

  document.getElementById('tabSide').classList.toggle('active',  angle === 'side');
  document.getElementById('tabFront').classList.toggle('active', angle === 'front');

  renderVideoPlayer(currentExercise, angle);
  track('video_angle_switch', { exercise_id: currentExercise.id, angle });
}

function handleVideoPlay(angle) {
  track('video_play', { exercise_id: currentExercise?.id, angle });
}

// ─── TITLE & META ─────────────────────────────────────────────────────────────

function renderTitle(e) {
  document.getElementById('exTitle').textContent   = e.name.zh;
  document.getElementById('exTitleEn').textContent = e.name.en;

  const dots = Array.from({ length: 5 }, () => `<span class="difficulty-dot"></span>`).join('');
  const equipmentText = (e.equipment || [])
    .map(eq => EQUIPMENT_LABELS[eq] || eq)
    .join(' · ');

  const equipTag = equipmentText
    ? `<span class="tag tag-default">${equipmentText}</span>`
    : '';

  document.getElementById('exMetaRow').innerHTML = `
    <span class="tag tag-accent">${PATTERN_LABELS[e.movement_pattern] || e.movement_pattern}</span>
    <span class="difficulty" data-level="${e.difficulty}">${dots}</span>
    ${equipTag}`;
}

// ─── MUSCLES ─────────────────────────────────────────────────────────────────

function renderMuscles(e) {
  const groups = [
    { label: '主要肌群',   muscles: e.muscles.primary,    tagClass: 'tag-muscle' },
    { label: '次要肌群',   muscles: e.muscles.secondary,  tagClass: 'tag-default' },
    { label: '协同稳定',   muscles: e.muscles.stabilizer, tagClass: 'tag-default' },
  ];

  document.getElementById('musclesGrid').innerHTML = groups
    .filter(g => g.muscles?.length)
    .map(g => `
      <div>
        <p class="muscles-group-title">${g.label}</p>
        <div class="muscles-list">
          ${g.muscles.map(m => `<span class="tag ${g.tagClass}">${m}</span>`).join('')}
        </div>
      </div>`)
    .join('');
}

// ─── KEY POINTS ───────────────────────────────────────────────────────────────

function renderKeyPoints(e) {
  document.getElementById('keyPointsList').innerHTML = (e.key_points || [])
    .map(point => `<li class="tip-item">${point}</li>`)
    .join('');
}

// ─── MISTAKES ────────────────────────────────────────────────────────────────

function renderMistakes(e) {
  const el = document.getElementById('mistakesList');
  // reuse tip-item style but swap the ::before counter for ✕ via mistake-item class
  el.innerHTML = (e.common_mistakes || [])
    .map(m => `<li class="mistake-item">${m}</li>`)
    .join('');
}

// ─── BREATHING ───────────────────────────────────────────────────────────────

function renderBreathing(e) {
  document.getElementById('breathingCard').textContent = e.breathing || '—';
}

// ─── SETS & REPS ─────────────────────────────────────────────────────────────

function renderSetsReps(e) {
  const sr = e.sets_reps || {};

  const restLabels = {
    strength:    '2–3 分钟',
    hypertrophy: '60–90 秒',
    endurance:   '30–60 秒',
  };

  document.getElementById('setsRepsTbody').innerHTML = Object.entries(sr)
    .map(([goal, value]) => `
      <tr>
        <td><span class="tag tag-default">${GOAL_LABELS[goal] || goal}</span></td>
        <td>${value}</td>
        <td style="color:var(--color-text-muted)">${restLabels[goal] || '—'}</td>
      </tr>`)
    .join('');
}

// ─── RELATED ─────────────────────────────────────────────────────────────────

async function renderRelated(e) {
  const ids = e.related || [];
  if (!ids.length) {
    document.getElementById('relatedScroll').closest('.mb-6').classList.add('hidden');
    return;
  }

  const related = await getExercises(ids);
  const scroll  = document.getElementById('relatedScroll');

  scroll.innerHTML = related.map(r => {
    const thumbContent = r.videos?.side
      ? `<video src="${r.videos.side}" muted playsinline preload="none"
                style="width:100%;height:80px;object-fit:cover;border-radius:var(--radius-sm)"></video>`
      : `<div style="height:80px;background:var(--color-surface);border-radius:var(--radius-sm);
                     display:flex;align-items:center;justify-content:center">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                style="width:24px;height:24px;color:var(--color-text-muted)">
             <path stroke-linecap="round" stroke-linejoin="round"
                   d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
             <path stroke-linecap="round" stroke-linejoin="round"
                   d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z"/>
           </svg>
         </div>`;

    return `
      <div class="related-card" onclick="goToExercise('${r.id}')">
        ${thumbContent}
        <p class="related-card-name">${r.name.zh}</p>
        <p style="font-size:10px;color:var(--color-text-muted);margin-top:2px">${r.name.en}</p>
      </div>`;
  }).join('');
}

// ─── ERROR ────────────────────────────────────────────────────────────────────

function showError() {
  document.getElementById('skeletonView').classList.add('hidden');
  document.getElementById('errorView').classList.remove('hidden');
}

// ─── SHARE ────────────────────────────────────────────────────────────────────

async function shareExercise() {
  if (!currentExercise) return;
  const shareData = {
    title: `${currentExercise.name.zh} · FitGuide`,
    text:  `学会 ${currentExercise.name.zh}（${currentExercise.name.en}）的正确做法`,
    url:   location.href,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(location.href);
      showToast('链接已复制', 'success');
    }
  } catch (_) {}
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function goToExercise(id) {
  track('exercise_open', { exercise_id: id, source: 'related' });
  location.href = `/exercise.html#${id}`;
}
