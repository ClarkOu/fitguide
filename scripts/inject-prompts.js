#!/usr/bin/env node
/**
 * scripts/inject-prompts.js
 * Writes _prompts fields for all exercises that don't already have them.
 * Style: pure white background, slow-motion seamless loop, gender-neutral athlete,
 *        dark charcoal athletic wear, 9:16 vertical, 4K.
 */

import fs   from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXERCISES_PATH = path.join(__dirname, '../public/data/exercises.json');

const SUFFIX = 'Pure white studio background, soft even lighting, dark charcoal athletic shorts and fitted tank top, full body in frame, 9:16 vertical portrait aspect ratio, 4K, clean fitness instruction style.';

const PROMPTS = {
  'squat-goblet': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a goblet squat holding a dumbbell vertically at chest height with both hands, elbows pointing down. Feet slightly wider than shoulder-width, toes turned out 45 degrees. Descent: upright torso, elbows push knees outward, hips drop below parallel. Ascent: drives through heels back to standing. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a goblet squat facing camera, holding a single dumbbell vertically at chest with both hands. Feet slightly wider than shoulder-width, toes turned out. Descent: knees track outward over toes, deep squat depth. Ascent: returns to standing. ${SUFFIX}`,
  },
  'squat-barbell-back': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell back squat with barbell resting on upper trapezius. Feet shoulder-width apart, toes slightly out. Descent: controlled, chest tall, knees track toes, hips descend below parallel. Ascent: drives through heels back to upright. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a barbell back squat facing camera, barbell on upper back. Feet shoulder-width apart, toes turned slightly out. Descent: knees push outward over toes, deep squat. Ascent: returns to standing. ${SUFFIX}`,
  },
  'squat-bulgarian': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a Bulgarian split squat. Rear foot elevated on a bench behind them, front foot placed one large step forward. Holding dumbbells at sides. Descent: front knee tracks over toes, rear knee lowers toward floor, torso upright. Ascent: drives through front heel back to start. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view slightly angled. An athletic person performs a Bulgarian split squat facing camera, rear foot on bench, front leg forward. Holding dumbbells. Descent: controlled lowering, front knee stable over toes. Ascent: returns to top. ${SUFFIX}`,
  },
  'squat-front': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell front squat, barbell resting on front deltoids with elbows raised high parallel to floor. Feet shoulder-width. Descent: very upright torso, knees travel forward, deep squat. Ascent: drives back to standing, elbows stay high throughout. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a barbell front squat facing camera, barbell on front deltoids, elbows raised high. Feet shoulder-width. Descent: knees track outward, deep squat. Ascent: back to standing. ${SUFFIX}`,
  },
  'hinge-rdl-db': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a dumbbell Romanian deadlift. Standing, dumbbells held in front of thighs, palms facing body. Hinge: hips push back, knees slightly bent, neutral spine, dumbbells slide down legs. Descent until strong hamstring stretch. Ascent: hips drive forward back to standing. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view. An athletic person performs a dumbbell Romanian deadlift facing camera, dumbbells at thighs. Controlled hip hinge, spine neutral, controlled descent and ascent. ${SUFFIX}`,
  },
  'hinge-deadlift': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a conventional barbell deadlift. Setup: feet hip-width, barbell over mid-foot, hinge down to grip bar, neutral spine, lats engaged. Pull: hips and shoulders rise together, bar stays close to legs. Lockout: hips fully extended, standing tall. Controlled lower back to floor. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a conventional deadlift facing camera. Grips barbell with shoulder-width stance, pulls from floor to full lockout standing, then lowers with control. ${SUFFIX}`,
  },
  'hinge-hip-thrust': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell hip thrust. Upper back against bench edge, barbell across hips with pad, feet flat on floor, knees bent 90 degrees. Thrust: hips drive upward to full extension, body parallel to floor, glutes fully contracted, top pause 1-2 seconds. Controlled lower. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view. An athletic person performs a barbell hip thrust, upper back on bench, facing camera. Hips thrust upward to full extension, knees stay wide, glutes contracted at top. Controlled descent. ${SUFFIX}`,
  },
  'hinge-kb-swing': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a kettlebell swing. Feet slightly wider than shoulder-width. Hinge: hips push back explosively, kettlebell swings back between legs. Drive: powerful hip extension propels kettlebell forward and upward to shoulder height, glutes fully contracted at top. Kettlebell descends and hips hinge back again. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a kettlebell swing facing camera. Explosive hip hinge drives kettlebell from between legs up to shoulder height, then controlled return. Body upright at top, hinge position at bottom. ${SUFFIX}`,
  },
  'hinge-goodmorning': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell good morning, barbell on upper traps. Feet shoulder-width, knees slightly bent. Hinge: hips push backward, torso leans forward maintaining perfectly neutral spine, until nearly parallel to floor. Ascent: hips drive forward, return to upright. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view. An athletic person performs a barbell good morning facing camera, barbell on upper back. Controlled forward hinge with neutral spine, then returns to standing. ${SUFFIX}`,
  },
  'push-h-bench-barbell': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell bench press lying on a flat bench. Barbell lowered from arms-extended position down to mid-chest (nipple line), elbows at 45-75 degrees from torso. Controlled descent, brief pause at chest, then pressed back up to lockout. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front-overhead view angled down. An athletic person performs a barbell bench press lying on flat bench facing up. Barbell descends to mid-chest and is pressed back up. Feet flat on floor, even grip, controlled motion. ${SUFFIX}`,
  },
  'push-h-bench-db': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a dumbbell bench press on a flat bench, holding a dumbbell in each hand. Dumbbells lower to chest level with slight wrist rotation, elbows at 45 degrees. Pause at bottom, press up until dumbbells nearly touch at top. ${SUFFIX}`,
    front: `Slow-motion seamless loop, angled front view. An athletic person performs a dumbbell bench press lying on flat bench facing up. Two dumbbells descend to chest level and are pressed back up, hands nearly touching at top. ${SUFFIX}`,
  },
  'push-h-cable-fly': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a cable fly standing between two cable machines set at chest height. Arms extend out to sides in a wide arc, elbows slightly bent and fixed. Cables are brought together in front of chest in a hugging motion, brief pause at center, controlled return. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a cable fly facing camera, cables set at chest height on both sides. Arms start wide and sweep together in front of chest, hands meet at center, pause, then open back out. ${SUFFIX}`,
  },
  'push-v-ohp-barbell': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a standing barbell overhead press. Barbell at collarbone level, grip slightly wider than shoulders. Press: bar travels slightly backward over head, arms lock out with bar directly over ears. Core braced, glutes tight. Controlled lower back to collarbone. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a standing barbell overhead press facing camera. Barbell pressed from shoulder level up overhead to full arm lockout, then lowered with control. ${SUFFIX}`,
  },
  'push-v-ohp-db': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a seated dumbbell shoulder press on an upright bench. Dumbbells at ear level, palms forward. Pressed overhead until arms nearly locked out, slight inward arc. Controlled lower back to start. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a seated dumbbell shoulder press facing camera. Both dumbbells pressed from ear level up overhead simultaneously, slight inward travel at top. Controlled descent. ${SUFFIX}`,
  },
  'push-v-lateral-raise': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a dumbbell lateral raise standing. Slight forward lean, elbows slightly bent and fixed. Dumbbells raised from sides up to shoulder height in a smooth arc, thumbs slightly lower than pinkies. 2-second controlled descent back to sides. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a dumbbell lateral raise facing camera. Arms rise from hips outward to shoulder level symmetrically, dumbbells tilt slightly forward. Slow controlled return. ${SUFFIX}`,
  },
  'pull-h-row-barbell': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a barbell bent-over row. Hinge position at 45 degrees, neutral spine, barbell hanging at arms' length. Pull: elbows drive back, barbell pulled to lower abdomen. Top pause with shoulder blades retracted. Controlled lower. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front-low view. An athletic person performs a barbell bent-over row facing camera at 45-degree hinge. Barbell pulled from hanging to abdomen level, back fully contracted, then lowered. ${SUFFIX}`,
  },
  'pull-h-row-db': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a single-arm dumbbell row with one knee and hand on a flat bench. Opposite arm holds dumbbell hanging straight down. Pull: elbow drives up and back, dumbbell pulled to hip. Top pause with lat contracted. Controlled lower. ${SUFFIX}`,
    front: `Slow-motion seamless loop, angled front view. An athletic person performs a single-arm dumbbell row on a bench, seen from slightly in front. Dumbbell pulled from hanging position up toward hip, back contracted at top. ${SUFFIX}`,
  },
  'pull-h-row-cable': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a seated cable row on a cable machine, feet on platform, knees slightly bent. Gripping V-bar handle. Pull: elbows drive back, handle pulled to abdomen, shoulder blades fully retracted. Brief hold, then controlled return with shoulder blades protracting. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a seated cable row facing camera. Arms extend toward cable, then pull handle to abdomen, chest tall and back contracted. Controlled return. ${SUFFIX}`,
  },
  'pull-h-facepull': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a face pull at a cable machine, rope attachment at face height. Pull: elbows rise high above shoulder level, rope pulled to forehead level, wrists externally rotate at end with thumbs pointing behind head. Brief hold, controlled return. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a face pull facing camera. Rope handle starts extended, pulled toward face with elbows flaring high, wrists rotate outward at end position. Slow return. ${SUFFIX}`,
  },
  'pull-v-pullup': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a pull-up on a horizontal bar. Start: dead hang, overhand grip slightly wider than shoulders. Pull: elbows drive down and back, chin rises above bar, chest approaches bar. Full pause at top. Controlled lower to dead hang. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a pull-up facing camera, overhand grip. Rises from dead hang until chin clears bar, body stable, then lowers with control back to full hang. ${SUFFIX}`,
  },
  'pull-v-chinup': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a chin-up with underhand (supinated) grip, shoulder-width. Start: dead hang. Pull: elbows draw back, chin rises above bar, slight upper body lean back. Controlled lower to full dead hang. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a chin-up facing camera, palms facing toward them, shoulder-width grip. Pulls from dead hang until chin clears bar, then lowers with control. ${SUFFIX}`,
  },
  'pull-v-lat-pulldown': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a lat pulldown at a cable machine, seated, wide overhand grip on bar. Torso slightly reclined, chest angled toward bar. Pull: elbows drive down and back, bar pulled to collarbone. Pause at bottom, controlled return as lats fully stretch. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs a lat pulldown facing camera, wide bar pulled down from overhead to collarbone level, shoulder blades retracted at bottom. Slow controlled ascent back up. ${SUFFIX}`,
  },
  'pull-v-straight-arm': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a straight-arm pulldown at a high cable station. Arms raised toward cable, slight elbow bend fixed. Lats contract to sweep bar from overhead down to thighs in an arc. Brief hold at bottom, controlled return. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front-low view. An athletic person performs a straight-arm pulldown facing camera, cable bar overhead. Arms sweep downward in wide arc to thighs, back contracted. Controlled return overhead. ${SUFFIX}`,
  },
  'core-plank': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person holds a forearm plank position. Elbows directly under shoulders, body forming a perfectly straight line from head to heels. Hips neither sagging nor raised. Core braced, glutes engaged. Steady hold position, subtle breathing visible. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view. An athletic person holds a forearm plank facing camera, forearms parallel, body in straight line. Core engaged, hips level. Steady hold position. ${SUFFIX}`,
  },
  'core-deadbug': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs a dead bug lying on back. Back pressed flat to floor, arms vertical, knees bent 90 degrees raised. Opposite arm and leg slowly extend outward in a controlled arc — right arm reaches back overhead while left leg extends forward — lower back never lifts from floor. Return and alternate sides. ${SUFFIX}`,
    front: `Slow-motion seamless loop, overhead-angled front view. An athletic person performs a dead bug lying on back facing up. Arms and matching legs start raised, opposite limbs extend outward and return, back stays flat. Controlled tempo. ${SUFFIX}`,
  },
  'core-hanging-knee': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs hanging knee raises on a pull-up bar. Start: dead hang. Core contracts, knees drawn up to chest with pelvis tilting posteriorly (lower back slightly rounds). Brief hold at top, controlled lower to full hang. No body swing. ${SUFFIX}`,
    front: `Slow-motion seamless loop, direct front view. An athletic person performs hanging knee raises facing camera. Hanging from bar, knees drawn symmetrically up toward chest, pause at top, lower with control. Stable, no swinging. ${SUFFIX}`,
  },
  'core-ab-wheel': {
    side:  `Slow-motion seamless loop, strict side view. An athletic person performs an ab wheel rollout from a kneeling position. Wheel starts under shoulders, core braced. Roll forward: body extends into a long lean line, hips and torso extended toward floor while maintaining neutral spine. Roll back: abs contract to pull wheel back to knees. ${SUFFIX}`,
    front: `Slow-motion seamless loop, low front view. An athletic person performs a kneeling ab wheel rollout facing camera. Ab wheel rolls away from camera as body extends forward, then core pulls it back. Full controlled range. ${SUFFIX}`,
  },
  'core-pallof-press': {
    side:  `Slow-motion seamless loop, side view. An athletic person performs a Pallof press standing sideways to a cable machine. Handles at chest height, cable pulling from the side. Arms extend fully forward against the rotational pull, hold 1-2 seconds, return to chest. Torso stays perfectly square throughout. ${SUFFIX}`,
    front: `Slow-motion seamless loop, front view. An athletic person performs a Pallof press facing camera, cable to one side. Hands push forward from chest to full arm extension resisting the rotation pull, pause, pull back to chest. Body stays upright and square. ${SUFFIX}`,
  },
};

async function main() {
  const exercises = JSON.parse(await fs.readFile(EXERCISES_PATH, 'utf8'));
  let updated = 0;

  for (const ex of exercises) {
    if (PROMPTS[ex.id]) {
      if (ex._prompts) {
        console.log(`⏭  ${ex.id} already has prompts, skipping`);
      } else {
        ex._prompts = PROMPTS[ex.id];
        console.log(`✅  ${ex.id}`);
        updated++;
      }
    }
  }

  await fs.writeFile(EXERCISES_PATH, JSON.stringify(exercises, null, 2), 'utf8');
  console.log(`\n✔ Done. ${updated} exercises updated.`);
}

main().catch(err => { console.error(err); process.exit(1); });
