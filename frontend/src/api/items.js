const BASE = window.electron ? 'http://localhost:14144/api' : '/api';

async function request(path, options = {}) {
    const res = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options,
    });

    if (res.status === 204) return null;

    const json = await res.json();
    if (!res.ok) throw new Error(json?.error?.message || 'Request failed');
    return json;
}

export const itemsApi = {
    getAll: (params = {}) => {
        const qs = new URLSearchParams(
            Object.fromEntries(Object.entries(params).filter(([, v]) => v && v !== 'all')),
        ).toString();
        return request(`/items${qs ? `?${qs}` : ''}`);
    },

    getById: (id) => request(`/items/${id}`),

    create: (data) =>
        request('/items', { method: 'POST', body: JSON.stringify(data) }),

    update: (id, data) =>
        request(`/items/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

    delete: (id) => request(`/items/${id}`, { method: 'DELETE' }),
};
