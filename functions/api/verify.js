// XS-Napolion — Cloudflare Pages Function
// API: POST /api/verify
// Required D1 binding: DB

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse({
      success: false,
      valid: false,
      error: "D1 binding DB is not configured."
    }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({
      success: false,
      valid: false,
      error: "Request body must be valid JSON."
    }, 400);
  }

  const appId =
    typeof body?.appId === "string" ? body.appId.trim() : "";
  const key =
    typeof body?.key === "string" ? body.key.trim() : "";

  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(appId) || !key || key.length > 200) {
    return jsonResponse({
      success: false,
      valid: false,
      error: "A valid appId and key are required."
    }, 400);
  }

  try {
    const keyHash = await sha256(key);
    const now = new Date().toISOString();

    const record = await env.DB.prepare(
      `SELECT expires_at, revoked_at
       FROM access_keys
       WHERE app_id = ? AND key_hash = ?
       LIMIT 1`
    ).bind(appId, keyHash).first();

    if (!record) {
      return jsonResponse({
        success: true,
        valid: false,
        reason: "key_not_found"
      });
    }

    if (record.revoked_at !== null) {
      return jsonResponse({
        success: true,
        valid: false,
        reason: "key_revoked"
      });
    }

    if (!record.expires_at || record.expires_at <= now) {
      return jsonResponse({
        success: true,
        valid: false,
        reason: "key_expired"
      });
    }

    return jsonResponse({
      success: true,
      valid: true,
      appId,
      expiresAt: record.expires_at
    });

  } catch {
    return jsonResponse({
      success: false,
      valid: false,
      error: "Verification failed. Check D1 schema and DB binding."
    }, 500);
  }
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return jsonResponse({
      success: false,
      valid: false,
      error: "Method not allowed. Use POST."
    }, 405);
  }

  return onRequestPost({ request, env });
}
