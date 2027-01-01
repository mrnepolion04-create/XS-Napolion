
// XS-Napolion — Application Catalogue API
// Route: GET /api/apps

const APPS = [
  { id: "napoleon-ai", name: "Napoleon AI", description: "Smart AI Assistant" },
  { id: "napoleon-bot", name: "Napoleon Bot", description: "Your Smart Bot" },
  { id: "napoleon-hack", name: "Napoleon Hack", description: "YOUR ETHICAL HACKER" },
  { id: "automation-ai", name: "Automation AI", description: "Smart Automation" },
  { id: "myra-ai-1", name: "Maya AI", description: "Creative AI Assistant" },
  { id: "nosu-ai", name: "Nosu AI", description: "Smart AI Companion" },
  { id: "nuva-ai", name: "Nuva AI", description: "Advanced AI Engine" },
  { id: "myra-ai-2", name: "Mayra AI", description: "Personal AI Assistant" },
  { id: "archer-ai", name: "Archer AI", description: "Precision AI Tool" },
  { id: "uncensored-coding-ai", name: "Uncensored Coding AI", description: "Smart Coding Assistant" },
  { id: "chatgpt", name: "ChatGPT", description: "Conversation AI" },
  { id: "gemini", name: "Gemini", description: "Multimodal AI Assistant" }
];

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
    platform: "XS-Napolion",
    total: APPS.length,
    apps: APPS.map(app => ({
      ...app,
      available: false,
      downloadUrl: null,
      currentVersion: null,
      latestVersion: null
    }))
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
