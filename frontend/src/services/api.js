const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const getReleases = async () => {
    const res = await fetch(`${API_URL}/releases`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
};

export const getRelease = async (id) => {
    const res = await fetch(`${API_URL}/releases/${id}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
};

export const createRelease = async (data) => {
    const res = await fetch(`${API_URL}/releases`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create');
    return res.json();
};

export const updateRelease = async (id, data) => {
    const res = await fetch(`${API_URL}/releases/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update');
    return res.json();
};

export const deleteRelease = async (id) => {
    const res = await fetch(`${API_URL}/releases/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete');
    return res.json();
};
