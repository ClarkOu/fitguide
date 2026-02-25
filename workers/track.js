/**
 * workers/track.js — Cloudflare Worker: anonymous analytics endpoint
 *
 * Receives POST /api/track with a JSON body, writes one row to
 * Cloudflare Analytics Engine. No PII is stored; IP is NOT logged.
 *
 * Deploy:
 *   wrangler deploy
 *
 * Bindings required (set in wrangler.toml):
 *   - ANALYTICS: Analytics Engine dataset binding named "ANALYTICS"
 */

export default {
  async fetch(request, env) {
    // ── CORS preflight ──────────────────────────────────────────────────────
    if (request.method === 'OPTIONS') {
      return corsResponse(null, 204);
    }

    if (request.method !== 'POST') {
      return corsResponse(JSON.stringify({ error: 'Method not allowed' }), 405);
    }

    // ── Parse body ──────────────────────────────────────────────────────────
    let payload;
    try {
      payload = await request.json();
    } catch {
      return corsResponse(JSON.stringify({ error: 'Invalid JSON' }), 400);
    }

    const {
      event   = 'unknown',
      path    = '',
      ts      = Date.now(),
      ...rest
    } = payload;

    // Sanitise: drop any accidental PII keys
    const safeRest = Object.fromEntries(
      Object.entries(rest).filter(([k]) =>
        !['email', 'user_id', 'uid', 'password', 'token'].includes(k.toLowerCase())
      )
    );

    // ── Write to Analytics Engine ────────────────────────────────────────────
    try {
      env.ANALYTICS.writeDataPoint({
        blobs:   [event, path, JSON.stringify(safeRest)],
        doubles: [ts],
        indexes: [event],          // enables filtering by event name in dashboard
      });
    } catch (err) {
      // Non-fatal: don't break the user experience
      console.error('Analytics write failed:', err);
    }

    return corsResponse(JSON.stringify({ ok: true }), 200);
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function corsResponse(body, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type':                'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods':'POST, OPTIONS',
      'Access-Control-Allow-Headers':'Content-Type',
    },
  });
}
