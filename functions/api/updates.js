
 // XS-Napolion — App Updates API
 // Route: GET /api/updates

const PLATFORM = "XS-Napolion";

const UPDATES = [];

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export async function onRequestGet() {
  return jsonResponse({
    success: true,
    platform: PLATFORM,
    total: UPDATES.length,
    updates: UPDATES
  });
}

export async function onRequest({ request }) {
  if (request.method !== "GET") {
    return jsonResponse({
      success: false,
      error: "Method not allowed. Use GET."
    }, 405);
  }

  return onRequestGet();
}
