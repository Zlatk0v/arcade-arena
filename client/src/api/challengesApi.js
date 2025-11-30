import { API_BASE_URL } from './config.js';

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getAll() {
  const res = await fetch(`${API_BASE_URL}/challenges`);
  if (!res.ok) {
    throw new Error('Failed to load challenges');
  }
  return res.json();
}

export async function getOne(id) {
  const res = await fetch(`${API_BASE_URL}/challenges/${id}`);
  if (!res.ok) {
    throw new Error('Failed to load challenge');
  }
  return res.json();
}

export async function create(data, token) {
  const res = await fetch(`${API_BASE_URL}/challenges`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(token),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to create challenge');
  }

  return res.json();
}

export async function update(id, data, token) {
  const res = await fetch(`${API_BASE_URL}/challenges/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(token),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to update challenge');
  }

  return res.json();
}

export async function remove(id, token) {
  const res = await fetch(`${API_BASE_URL}/challenges/${id}`, {
    method: 'DELETE',
    headers: {
      ...authHeaders(token),
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to delete challenge');
  }
}

export async function toggleLike(id, token) {
  const res = await fetch(`${API_BASE_URL}/challenges/${id}/like`, {
    method: 'POST',
    headers: {
      ...authHeaders(token),
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to like challenge');
  }

  return res.json();
}
