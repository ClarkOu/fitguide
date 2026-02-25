#!/usr/bin/env node
/**
 * scripts/generate-videos.js
 *
 * Reads all 60 Seedance 2.0 prompts from exercises.json and submits them
 * to the Seedance API (via ByteDance VolcEngine), then polls until complete
 * and saves the result video URLs to a local file: scripts/video-results.json
 *
 * Usage:
 *   SEEDANCE_API_KEY=your_key node scripts/generate-videos.js
 *
 * Options (env vars):
 *   SEEDANCE_API_KEY   — required
 *   CONCURRENCY        — how many videos to generate in parallel (default: 3)
 *   START_INDEX        — resume from exercise N (0-based, default: 0)
 *
 * Output:
 *   scripts/video-results.json  — map of exercise_id → { side, front } URLs
 *
 * NOTE: Seedance 2.0 generation takes ~2-5 minutes per video.
 *       60 videos × ~3 min avg = ~3 hours total (3 concurrent).
 */

import fs   from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname     = path.dirname(fileURLToPath(import.meta.url));
const EXERCISES_PATH = path.join(__dirname, '../public/data/exercises.json');
const RESULTS_PATH   = path.join(__dirname, 'video-results.json');

const API_KEY     = process.env.SEEDANCE_API_KEY;
const CONCURRENCY = parseInt(process.env.CONCURRENCY || '3', 10);
const START_INDEX = parseInt(process.env.START_INDEX  || '0', 10);

// Seedance 2.0 API endpoint (VolcEngine)
// Docs: https://www.volcengine.com/docs/85128
const API_BASE = 'https://ark.cn-beijing.volces.com/api/v3';
const MODEL_ID = 'seedance-1-0-lite-t2v-250418';  // text-to-video

if (!API_KEY) {
  console.error('❌  SEEDANCE_API_KEY is not set');
  process.exit(1);
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const exercises = JSON.parse(await fs.readFile(EXERCISES_PATH, 'utf8'));

  // Load existing results so we can resume
  let results = {};
  try {
    results = JSON.parse(await fs.readFile(RESULTS_PATH, 'utf8'));
    console.log(`▶  Resuming. Already have ${Object.keys(results).length} entries.`);
  } catch {
    console.log('▶  Starting fresh.');
  }

  // Build task list: each exercise × 2 angles
  const tasks = [];
  exercises.forEach((ex, idx) => {
    if (idx < START_INDEX) return;
    ['side', 'front'].forEach(angle => {
      // Skip if already generated
      if (results[ex.id]?.[angle]) return;
      const prompt = ex._prompts?.[angle];  // stored in exercises.json during authoring
      if (!prompt) {
        console.warn(`⚠  No prompt for ${ex.id} (${angle}) — skipping`);
        return;
      }
      tasks.push({ exerciseId: ex.id, angle, prompt });
    });
  });

  console.log(`▶  ${tasks.length} videos to generate (${CONCURRENCY} concurrent)\n`);

  // Process in batches of CONCURRENCY
  for (let i = 0; i < tasks.length; i += CONCURRENCY) {
    const batch = tasks.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(task => processTask(task, results)));
    // Save after each batch
    await fs.writeFile(RESULTS_PATH, JSON.stringify(results, null, 2));
    console.log(`💾 Saved progress (${Object.values(results).flatMap(v => Object.values(v)).length} URLs)\n`);
  }

  console.log('✅  All done! Results saved to scripts/video-results.json');
  console.log('    Next step: node scripts/upload-videos.js');
}

// ─── Per-task ─────────────────────────────────────────────────────────────────

async function processTask(task, results) {
  const { exerciseId, angle, prompt } = task;
  console.log(`⏳ Submitting: ${exerciseId} (${angle})`);

  try {
    // 1. Submit generation task
    const taskId = await submitGeneration(prompt);
    console.log(`   Task ID: ${taskId}`);

    // 2. Poll until complete (max 15 min)
    const videoUrl = await pollUntilDone(taskId, `${exerciseId}/${angle}`);

    // 3. Save result
    if (!results[exerciseId]) results[exerciseId] = {};
    results[exerciseId][angle] = videoUrl;

    console.log(`✅ Done: ${exerciseId} (${angle}) → ${videoUrl.slice(0, 60)}…`);
  } catch (err) {
    console.error(`❌ Failed: ${exerciseId} (${angle}): ${err.message}`);
  }
}

// ─── API calls ────────────────────────────────────────────────────────────────

async function submitGeneration(prompt) {
  const res = await fetch(`${API_BASE}/video_generation`, {
    method:  'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type':  'application/json',
    },
    body: JSON.stringify({
      model: MODEL_ID,
      content: [{ type: 'text', text: prompt }],
      parameters: {
        duration:      5,     // seconds
        aspect_ratio:  '16:9',
        resolution:    '720p',
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Submit failed (${res.status}): ${body}`);
  }

  const data = await res.json();
  return data.id;
}

async function pollUntilDone(taskId, label, maxMinutes = 15) {
  const deadline = Date.now() + maxMinutes * 60 * 1000;
  const INTERVAL = 15_000; // poll every 15s

  while (Date.now() < deadline) {
    await sleep(INTERVAL);

    const res = await fetch(`${API_BASE}/video_generation/${taskId}`, {
      headers: { 'Authorization': `Bearer ${API_KEY}` },
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Poll failed (${res.status}): ${body}`);
    }

    const data = await res.json();
    const status = data.status;

    if (status === 'succeeded') {
      const url = data.content?.[0]?.video_url || data.video_url;
      if (!url) throw new Error('Succeeded but no video_url in response');
      return url;
    }

    if (status === 'failed') {
      throw new Error(`Generation failed: ${JSON.stringify(data.error)}`);
    }

    // Still running
    const elapsed = Math.round((Date.now() - (deadline - maxMinutes * 60 * 1000)) / 1000);
    process.stdout.write(`   [${label}] ${status} … ${elapsed}s\r`);
  }

  throw new Error(`Timed out after ${maxMinutes} minutes`);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
