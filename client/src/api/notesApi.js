const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.detail || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function listNotes({ tag, category, search } = {}) {
  const params = new URLSearchParams();
  if (tag) params.set("tag", tag);
  if (category) params.set("category", category);
  if (search) params.set("search", search);
  const query = params.toString();
  return request(`/notes${query ? `?${query}` : ""}`);
}

export function getNote(id) {
  return request(`/notes/${id}`);
}

export function createNote(note) {
  return request("/notes", { method: "POST", body: JSON.stringify(note) });
}

export function updateNote(id, note) {
  return request(`/notes/${id}`, { method: "PUT", body: JSON.stringify(note) });
}

export function deleteNote(id) {
  return request(`/notes/${id}`, { method: "DELETE" });
}

export function listTags() {
  return request("/tags");
}

export function listCategories() {
  return request("/categories");
}
