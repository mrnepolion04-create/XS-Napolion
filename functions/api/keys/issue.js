
// XS-Napolion — Cloudflare Pages Function
// Route: POST /api/keys/issue
// Required D1 binding: DB
// Required table: access_keys

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function randomHex(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return [...bytes]
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hashKey(key) {
  const data = new TextEncoder().encode(key);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Expiry: next midnight in Bangladesh (UTC+06:00).
function getNextDhakaMidnight(now = new Date()) {
  const dhakaNow = new Date(now.getTime() + 6 * 60 * 60 * 1000);
  const nextMidnight = Date.UTC(
    dhakaNow.getUTCFullYear(),
    dhakaNow.getUTCMonth(),
    dhakaNow.getUTCDate() + 1,
    0, 0, 0, 0
  );
  return new Date(nextMidnight - 6 * 60 * 60 * 1000).toISOString();
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse({
      success: false,
      error: "D1 binding DB is not configured."
    }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({
      success: false,
      error: "Request body must be valid JSON."
    }, 400);
  }

  const appId =
    typeof body?.appId === "string" ? body.appId.trim() : "";

  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(appId)) {
    return jsonResponse({
      success: false,
      error: "A valid appId is required."
    }, 400);
  }

  const now = new Date().toISOString();
  const expiresAt = getNextDhakaMidnight();
  const plainKey = `XS-${randomHex(24).toUpperCase()}`;
  const keyHash = await hashKey(plainKey);
  const keyId = randomHex(16);

  try {
    await env.DB.batch([
      env.DB.prepare(
        `UPDATE access_keys
         SET revoked_at = ?
         WHERE app_id = ? AND revoked_at IS NULL`
      ).bind(now, appId),

      env.DB.prepare(
        `INSERT INTO access_keys
         (key_id, app_id, key_hash, created_at, expires_at, revoked_at)
         VALUES (?, ?, ?, ?, ?, NULL)`
      ).bind(keyId, appId, keyHash, now, expiresAt)
    ]);

    return jsonResponse({
      success: true,
      appId,
      key: plainKey,
      expiresAt,
      message: "New key created. Previous keys for this app have been revoked."
    }, 201);

  } catch {
    return jsonResponse({
      success: false,
      error: "Could not issue key. Check D1 table schema and DB binding."
    }, 500);
  }
}
