/**
 * today.js — Today's workout page
 *
 * Flow:
 *  1. requireAuth() — must be logged in
 *  2. Load user's active plan + today's day schedule
 *  3. Check if already checked in (show done view if yes)
 *  4. Render exercise checklist
 *  5. Tap exercise row → toggle done + start rest timer
 *  6. All done → "Finish workout" button appears
 *  7. Finish → saveCheckin() + advanceUserDay() → done view
 */

let userPlan       = null;   // row from user_plans table
let plan           = null;   // full plan object from plans.json
let planDay        = null;   // today's schedule day object
let dayItems       = [];     // [{exercise, sets, reps, rest_seconds}, …]
let checkedIds     = new Set();  // exercise ids user has ticked

// Rest timer state
let restTimerInterval = null;
let restSecondsLeft   = 0;

// ─── INIT ────────────────────────────────────────────────────────────────────

(async function init() {
  // Auth gate
  const session = await requireAuth();
  renderNavActions(session);

  try {
    userPlan = await getUserPlan();

    if (!userPlan) {
      show('noPlanView');
      return;
    }

    // Load plan definition
    plan = await getPlan(userPlan.plan_id);
    if (!plan) { show('noPlanView'); return; }

    // Check if already checked in for current week/day
    const alreadyDone = await hasCheckin(
      userPlan.plan_id,
      userPlan.current_week,
      userPlan.current_day
    );

    if (alreadyDone) {
      showDoneView(true);
      return;
    }

    // Load today's exercises
    dayItems = await getPlanDayExercises(userPlan.plan_id, userPlan.current_day);
    planDay  = plan.schedule.find(d => d.day_index === userPlan.current_day);

    renderWorkout();
    show('workoutView');

  } catch (err) {
    console.error(err);
    showToast('加载失败，请刷新重试', 'error');
  } finally {
    hide('skeletonView');
  }

  track('page_view', { page: 'today' });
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

// ─── RENDER WORKOUT ──────────────────────────────────────────────────────────

function renderWorkout() {
  const totalDays = plan.schedule.length;

  // Header labels
  document.getElementById('workoutPlanLabel').textContent = plan.name;
  document.getElementById('workoutDayLabel').textContent  =
    planDay?.name || `第 ${userPlan.current_day} 天`;
  document.getElementById('workoutProgressTag').textContent =
    `第 ${userPlan.current_week} 周`;

  updateProgress();

  // Exercise list
  const list = document.getElementById('exerciseList');
  list.innerHTML = dayItems.map((item, idx) => exerciseItemHTML(item, idx)).join('');
}

function exerciseItemHTML(item, idx) {
  const e = item.exercise;
  if (!e) return '';

  return `
    <div class="workout-exercise-item" id="exItem-${e.id}" data-id="${e.id}" data-rest="${item.rest_seconds}">
      <!-- Checkbox -->
      <button class="exercise-check" id="check-${e.id}"
              onclick="toggleExercise('${e.id}', ${item.rest_seconds})"
              aria-label="标记完成">
        <svg viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"/>
        </svg>
      </button>

      <!-- Info -->
      <div style="flex:1;min-width:0">
        <p class="workout-ex-title truncate">${e.name.zh}</p>
        <p class="workout-ex-meta">${item.sets} 组 × ${item.reps}</p>
      </div>

      <!-- Link to detail -->
      <a href="/exercise.html#${e.id}"
         onclick="event.stopPropagation()"
         style="color:var(--color-text-muted);padding:var(--space-2)"
         title="查看动作详情">
        <svg viewBox="0 0 20 20" fill="currentColor" style="width:16px;height:16px">
          <path fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd"/>
        </svg>
      </a>
    </div>`;
}

// ─── TOGGLE EXERCISE ─────────────────────────────────────────────────────────

function toggleExercise(exerciseId, restSeconds) {
  const wasChecked = checkedIds.has(exerciseId);

  if (wasChecked) {
    // Uncheck
    checkedIds.delete(exerciseId);
    document.getElementById(`check-${exerciseId}`).classList.remove('checked');
    document.getElementById(`exItem-${exerciseId}`).classList.remove('done');
    stopRestTimer();
  } else {
    // Check
    checkedIds.add(exerciseId);
    document.getElementById(`check-${exerciseId}`).classList.add('checked');
    document.getElementById(`exItem-${exerciseId}`).classList.add('done');

    // Start rest timer if there's a next unchecked exercise
    const hasMore = dayItems.some(item => !checkedIds.has(item.exercise?.id));
    if (hasMore && restSeconds > 0) {
      startRestTimer(restSeconds);
    }
  }

  updateProgress();
  checkAllDone();
}

// ─── PROGRESS ────────────────────────────────────────────────────────────────

function updateProgress() {
  const total   = dayItems.filter(i => i.exercise).length;
  const done    = checkedIds.size;
  const pct     = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById('progressBarFill').style.width = `${pct}%`;
  document.getElementById('progressLabel').textContent   =
    `已完成 ${done} / ${total} 个动作`;
}

function checkAllDone() {
  const total = dayItems.filter(i => i.exercise).length;
  const done  = checkedIds.size;
  const finishBtn = document.getElementById('finishBtn');

  if (done >= total && total > 0) {
    finishBtn.classList.remove('hidden');
    stopRestTimer();
  } else {
    finishBtn.classList.add('hidden');
  }
}

// ─── REST TIMER ──────────────────────────────────────────────────────────────

function startRestTimer(seconds) {
  stopRestTimer();
  restSecondsLeft = seconds;
  updateTimerDisplay();

  const timerEl = document.getElementById('restTimer');
  timerEl.classList.add('visible');

  restTimerInterval = setInterval(() => {
    restSecondsLeft--;
    updateTimerDisplay();

    if (restSecondsLeft <= 0) {
      stopRestTimer();
      // Vibrate if supported
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      showToast('休息结束，继续！', 'success', 2000);
    }
  }, 1000);
}

function stopRestTimer() {
  clearInterval(restTimerInterval);
  restTimerInterval = null;
  document.getElementById('restTimer').classList.remove('visible');
}

function skipRest() {
  stopRestTimer();
}

function addRestTime(seconds) {
  restSecondsLeft += seconds;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  document.getElementById('restTimerCount').textContent = formatTime(restSecondsLeft);
}

// ─── FINISH WORKOUT ──────────────────────────────────────────────────────────

async function finishWorkout() {
  const btn = document.getElementById('finishBtn');
  btn.disabled = true;
  btn.textContent = '保存中…';

  try {
    const completedExercises = [...checkedIds];

    await saveCheckin({
      planId:             userPlan.plan_id,
      week:               userPlan.current_week,
      day:                userPlan.current_day,
      completedExercises,
    });

    // Advance to next day
    userPlan = await advanceUserDay();

    track('checkin', {
      plan_id:  userPlan.plan_id,
      week:     userPlan.current_week,
      day:      userPlan.current_day,
      count:    completedExercises.length,
    });

    stopRestTimer();
    showDoneView(false);

  } catch (err) {
    console.error(err);
    showToast('打卡失败，请重试', 'error');
    btn.disabled = false;
    btn.textContent = '完成训练 · 打卡！';
  }
}

// ─── DONE VIEW ───────────────────────────────────────────────────────────────

function showDoneView(wasAlreadyDone) {
  hide('skeletonView');
  hide('workoutView');
  hide('noPlanView');
  hide('finishBtn');

  const subtitle = document.getElementById('doneSubtitle');
  if (wasAlreadyDone) {
    subtitle.textContent = '明天继续保持！';
  } else {
    const checkins = checkedIds.size;
    subtitle.textContent =
      `完成了 ${checkins} 个动作 · 下次训练：第 ${userPlan?.current_week} 周第 ${userPlan?.current_day} 天`;
  }

  show('doneView');
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function show(id) { document.getElementById(id)?.classList.remove('hidden'); }
function hide(id) { document.getElementById(id)?.classList.add('hidden'); }
