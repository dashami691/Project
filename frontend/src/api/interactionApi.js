// frontend/src/api/interactionApi.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function createInteractionAPI(payload) {
  const res = await fetch(`${BASE}/interactions/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error("Failed to create interaction");
  }
  return await res.json();
}

export async function getInteractionsByHcpAPI(hcpId) {
  const res = await fetch(`${BASE}/interactions/hcp/${encodeURIComponent(hcpId)}`);
  if (!res.ok) throw new Error("Failed to fetch interactions");
  return await res.json();
}

export async function getInteractionAPI(id) {
  const res = await fetch(`${BASE}/interactions/${id}`);
  if (!res.ok) throw new Error("Failed to fetch interaction");
  return await res.json();
}

export async function editInteractionAPI(id, updates) {
  const res = await fetch(`${BASE}/interactions/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(updates)
  });
  if (!res.ok) throw new Error("Failed to update interaction");
  return await res.json();
}

export async function callAgentAPI(payload) {
  const res = await fetch(`${BASE}/interactions/agent`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Agent call failed");
  return await res.json();
}
