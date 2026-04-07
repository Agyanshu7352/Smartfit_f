/**
 * SmartFit Designer — API Client
 * Lightweight fetch wrapper with JWT auth interceptor
 */

const BASE_URL = '/api/v1';

// ─── Token helpers ───────────────────────────────────────────
export const getToken        = () => localStorage.getItem('smartfit_token');
export const getRefreshToken = () => localStorage.getItem('smartfit_refresh_token');
export const setTokens       = (access, refresh) => {
  localStorage.setItem('smartfit_token', access);
  if (refresh) localStorage.setItem('smartfit_refresh_token', refresh);
};
export const clearTokens = () => {
  localStorage.removeItem('smartfit_token');
  localStorage.removeItem('smartfit_refresh_token');
};

// ─── Core request function ───────────────────────────────────
async function request(endpoint, { method = 'GET', body, auth = true, headers = {} } = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const opts = {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
  };

  // Attach bearer token when available and requested
  if (auth) {
    const token = getToken();
    if (token) opts.headers['Authorization'] = `Bearer ${token}`;
  }

  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(url, opts);

  // Try to parse JSON regardless of status
  let data;
  const text = await res.text();
  try { data = JSON.parse(text); } catch { data = { detail: text }; }

  if (!res.ok) {
    const err = new Error(data.detail || data.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data   = data;
    throw err;
  }

  return data;
}

// ─── Convenience helpers ─────────────────────────────────────
export const apiGet    = (endpoint, opts) => request(endpoint, { method: 'GET',    ...opts });
export const apiPost   = (endpoint, body, opts) => request(endpoint, { method: 'POST',   body, ...opts });
export const apiPut    = (endpoint, body, opts) => request(endpoint, { method: 'PUT',    body, ...opts });
export const apiDelete = (endpoint, opts) => request(endpoint, { method: 'DELETE', ...opts });

export default { apiGet, apiPost, apiPut, apiDelete, setTokens, clearTokens, getToken };
