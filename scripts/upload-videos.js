#!/usr/bin/env node
/**
 * scripts/upload-videos.js
 *
 * Reads scripts/video-results.json (output of generate-videos.js),
 * downloads each video from the Seedance CDN URL, uploads it to
 * Cloudflare R2 (or Stream), then patches exercises.json with the
 * final public CDN URLs.
 *
 * Usage:
 *   CF_ACCOUNT_ID=xxx CF_R2_TOKEN=xxx R2_BUCKET=fitguide-videos \
 *     node scripts/upload-videos.js
 *
 * Env vars:
 *   CF_ACCOUNT_ID   — Cloudflare account ID
 *   CF_R2_TOKEN     — R2 API token (needs Object Write permission)
 *   R2_BUCKET       — R2 bucket name (default: fitguide-videos)
 *   R2_PUBLIC_URL   — public CDN base URL for the bucket
 *                     e.g. https://videos.yoursite.com  (custom domain)
 *                     or   https://pub-xxxx.r2.dev       (R2 public URL)
 *   CONCURRENCY     — parallel uploads (default: 4)
 *
 * What it does:
 *   1. For each exercise × angle, download the Seedance video
 *   2. Upload to R2 at path: videos/{exercise_id}/{angle}.mp4
 *   3. Update exercises.json  videos.side / videos.front  fields
 *   4. Save updated exercises.json in place
 */

import fs      from 'fs/promises';
import path    from 'path';
import { Readable } from 'stream';
import { fileURLToPath } from 'url';

const __dirname       = path.dirname(fileURLToPath(import.meta.url));
const EXERCISES_PATH  = path.join(__dirname, '../public/data/exercises.json');
const RESULTS_PATH    = path.join(__dirname, 'video-results.json');

const CF_ACCOUNT_ID   = process.env.CF_ACCOUNT_ID;
const CF_R2_TOKEN     = process.env.CF_R2_TOKEN;
const R2_BUCKET       = process.env.R2_BUCKET      || 'fitguide-videos';
const R2_PUBLIC_URL   = (process.env.R2_PUBLIC_URL  || '').replace(/\/$/, '');
const CONCURRENCY     = parseInt(process.env.CONCURRENCY || '4', 10);

if (!CF_ACCOUNT_ID || !CF_R2_TOKEN) {
  console.error('❌  CF_ACCOUNT_ID and CF_R2_TOKEN are required');
  process.exit(1);
}
if (!R2_PUBLIC_URL) {
  console.error('❌  R2_PUBLIC_URL is required (e.g. https://pub-xxx.r2.dev)');
  process.exit(1);
}

// R2 S3-compatible API base
const R2_ENDPOINT = `https://${CF_ACCOUNT_ID}.r2.cloudflarestorage.com`;

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const [exercises, videoResults] = await Promise.all([
    fs.readFile(EXERCISES_PATH, 'utf8').then(JSON.parse),
    fs.readFile(RESULTS_PATH,   'utf8').then(JSON.parse),
  ]);

  // Build task list
  const tasks = [];
  exercises.forEach(ex => {
    const result = videoResults[ex.id];
    if (!result) return;

    ['side', 'front'].forEach(angle => {
      const srcUrl = result[angle];
      if (!srcUrl) return;

      // Skip if already a permanent URL (our R2 domain)
      if (ex.videos?.[angle]?.startsWith(R2_PUBLIC_URL)) {
        console.log(`⏭  Skip ${ex.id}/${angle} (already uploaded)`);
        return;
      }

      tasks.push({ ex, angle, srcUrl });
    });
  });

  console.log(`▶  ${tasks.length} videos to upload (${CONCURRENCY} concurrent)\n`);

  // Process in batches
  for (let i = 0; i < tasks.length; i += CONCURRENCY) {
    const batch = tasks.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(t => processTask(t, exercises)));
  }

  // Write updated exercises.json
  await fs.writeFile(EXERCISES_PATH, JSON.stringify(exercises, null, 2));
  console.log('\n✅  exercises.json updated with final video URLs.');
  console.log('    Commit and push to deploy!');
}

// ─── Per-task ─────────────────────────────────────────────────────────────────

async function processTask({ ex, angle, srcUrl }, exercises) {
  const r2Key     = `videos/${ex.id}/${angle}.mp4`;
  const publicUrl = `${R2_PUBLIC_URL}/${r2Key}`;

  console.log(`⬆  Uploading ${ex.id}/${angle}…`);

  try {
    // 1. Download from Seedance CDN
    const videoRes = await fetch(srcUrl);
    if (!videoRes.ok) throw new Error(`Download failed: ${videoRes.status}`);
    const videoBuffer = await videoRes.arrayBuffer();

    // 2. Upload to R2 via S3-compatible API
    await uploadToR2(r2Key, Buffer.from(videoBuffer));

    // 3. Patch the in-memory exercises array
    const target = exercises.find(e => e.id === ex.id);
    if (target) {
      if (!target.videos) target.videos = {};
      target.videos[angle] = publicUrl;
    }

    console.log(`✅  ${ex.id}/${angle} → ${publicUrl}`);
  } catch (err) {
    console.error(`❌  ${ex.id}/${angle}: ${err.message}`);
  }
}

// ─── R2 Upload ────────────────────────────────────────────────────────────────

async function uploadToR2(key, buffer) {
  const url = `${R2_ENDPOINT}/${R2_BUCKET}/${key}`;

  const res = await fetch(url, {
    method:  'PUT',
    headers: {
      'Authorization': `Bearer ${CF_R2_TOKEN}`,
      'Content-Type':  'video/mp4',
      'Content-Length': String(buffer.byteLength),
    },
    body: buffer,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`R2 PUT failed (${res.status}): ${body}`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
