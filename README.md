# FitGuide

English | [中文](README.zh.md)

A mobile-first fitness exercise library with AI-generated demonstration videos. 30 exercises × dual-angle slow-motion videos × fully automated content pipeline.

---

## Features

- **Exercise Library** — 30 exercises categorized by movement pattern (Squat / Hinge / Push / Pull / Core), with muscle groups, key points, common mistakes, and set/rep schemes
- **Dual-Angle Videos** — Side and front view slow-motion loops, batch-generated via the Seedance 2.0 text-to-video API
- **Training Plans** — 4 preset programs (3-day Full Body / 4-day Upper-Lower / 3-day PPL / 2-day Minimal), with plan selection and week tracking
- **Today's Workout** — Shows the day's exercises based on your active plan, with per-exercise check-off
- **History** — Calendar view of completed workouts
- **User Auth** — Email login, data stored in Supabase

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vanilla HTML / CSS / JS, no framework |
| Hosting | Cloudflare Pages |
| User Data | Supabase (Auth + PostgreSQL) |
| Video Storage | Cloudflare R2 |
| Analytics | Cloudflare Workers + Analytics Engine |
| Video Generation | Seedance 2.0 (VolcEngine ARK API) |

---

## Project Structure

```
public/
├── index.html          # Exercise library home
├── exercise.html       # Exercise detail page (#exercise-id)
├── plans.html          # Training plans page
├── today.html          # Today's workout page
├── history.html        # Workout history page
├── auth.html           # Login / signup page
├── css/style.css
├── js/
│   ├── data.js         # Data loading + constants
│   ├── exercise.js     # Exercise detail logic
│   ├── plans.js        # Training plans logic
│   ├── today.js        # Today's workout logic
│   ├── history.js      # History logic
│   ├── index.js        # Home page logic
│   └── auth.js         # Supabase auth
├── data/
│   ├── exercises.json  # 30 exercises (includes _prompts fields)
│   └── plans.json      # 4 training plans
└── videos/
    └── {exercise-id}/
        ├── {exercise-id}-side.mp4
        └── {exercise-id}-front.mp4

scripts/
├── inject-prompts.js   # Write Seedance prompts into exercises.json
├── generate-videos.js  # Call Seedance API to batch-generate videos
└── upload-videos.js    # Download videos and upload to Cloudflare R2

workers/
└── track.js            # Analytics Worker (/api/track)

supabase/
└── schema.sql          # Database schema
```

---

## Local Development

```bash
# Install dependencies (wrangler only)
npm install

# Start a local static server
npx serve public --listen 3456
```

Open `http://localhost:3456`

Exercise detail pages use hash routing:
```
http://localhost:3456/exercise.html#squat-bodyweight
```

---

## Video Generation Pipeline

Every exercise in `exercises.json` has `_prompts.side` and `_prompts.front` fields that drive a three-step automated pipeline:

### Step 1: Inject Prompts (already done)

```bash
node scripts/inject-prompts.js
```

### Step 2: Generate Videos

Requires a Seedance 2.0 API key from the [VolcEngine ARK platform](https://ark.cn-beijing.volces.com).

```bash
SEEDANCE_API_KEY=your_key node scripts/generate-videos.js
```

Output: `scripts/video-results.json` — maps each exercise to temporary Seedance CDN URLs.

Each video takes ~2–5 minutes to generate. 60 videos at concurrency 3 = ~3 hours total. Supports resuming from a checkpoint via `START_INDEX=N`.

### Step 3: Upload to R2 and Write Back Paths

Requires Cloudflare R2 credentials.

```bash
CF_ACCOUNT_ID=xxx \
CF_R2_TOKEN=xxx \
R2_BUCKET=fitguide-videos \
R2_PUBLIC_URL=https://pub-xxxx.r2.dev \
node scripts/upload-videos.js
```

This downloads each video from Seedance, uploads it to R2, and automatically writes the permanent public URL back into `exercises.json` (`videos.side` / `videos.front`).

### Manually Placing Videos (for local testing)

Name the file and drop it into the correct folder:

```
public/videos/{exercise-id}/{exercise-id}-side.mp4
public/videos/{exercise-id}/{exercise-id}-front.mp4
```

---

## Deployment

### Cloudflare Pages (frontend)

```bash
npm run deploy:pages
```

Or connect this GitHub repo in the Cloudflare Dashboard with:
- Build command: *(leave empty)*
- Output directory: `public`

### Cloudflare Workers (analytics)

Update the domain in `wrangler.toml`, then:

```bash
npm run deploy:worker
```

### Supabase

1. Create a project and run `supabase/schema.sql` in the SQL Editor
2. Replace the placeholder credentials in `public/js/auth.js`:

```js
const SUPABASE_URL  = 'https://YOUR_PROJECT.supabase.co'
const SUPABASE_ANON = 'YOUR_ANON_KEY'
```

---

## Video Style Guide

All videos follow a consistent style for a uniform look across the library:

- **Background**: Pure white / light grey studio
- **Motion**: Slow-motion seamless loop
- **Athlete**: Gender-neutral, dark charcoal athletic wear
- **Aspect ratio**: 9:16 vertical
- **Resolution**: 4K
