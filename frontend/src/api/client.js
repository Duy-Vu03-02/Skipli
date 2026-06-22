
export async function apiFetch(url, options = {}) {
  const user = JSON.parse(localStorage.getItem('classroom_user') || 'null');
  const token = user?.token || user?.accessToken || null; 
  const authHeader = token ? `Bearer ${token}` : null;
  const headers = {
    ...(options.headers || {}),
    ...(authHeader ? { Authorization: authHeader } : {}),
  };
  return fetch(url, { ...options, headers });
}
