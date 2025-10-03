const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

/** Helper: кидає помилку для не-2xx, повертає JSON для 2xx */
export async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    cache: 'no-store',
  });

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    // Витягуємо максимально корисне повідомлення
    let message = 'Request failed';
    if (data) {
      if (Array.isArray(data.detail)) {
        // FastAPI validation errors
        message = data.detail.map(d => d.msg || JSON.stringify(d)).join('; ');
      } else if (typeof data.detail === 'string') {
        message = data.detail;
      } else if (typeof data.message === 'string') {
        message = data.message;
      } else if (typeof data === 'string') {
        message = data;
      } else {
        message = JSON.stringify(data);
      }
    }
    const err = new Error(message);
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
}

/** Cats API */
export const CatsAPI = {
  list: () => apiFetch('/cats', { method: 'GET' }),
  create: (payload) => apiFetch('/cats', { method: 'POST', body: JSON.stringify(payload) }),
  get: (id) => apiFetch(`/cats/${id}`, { method: 'GET' }),
  updateSalary: (id, salary) => apiFetch(`/cats/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ salary })
  }),
  remove: (id) => apiFetch(`/cats/${id}`, { method: 'DELETE' }),
};
