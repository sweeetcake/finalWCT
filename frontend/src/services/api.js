const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(/\/+$/, '');
const TOKEN_KEY = 'sweetcake_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      clearToken();
    }
    const firstValidationError = data.errors
      ? Object.values(data.errors).flat()[0]
      : null;
    const error = new Error(firstValidationError || data.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const authApi = {
  login: (email, password) =>
    apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (name, email, password, password_confirmation) =>
    apiRequest('/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, password_confirmation }),
    }),
  me: () => apiRequest('/me'),
  logout: () => apiRequest('/logout', { method: 'POST' }),
};

export const cakesApi = {
  list: () => apiRequest('/cakes'),
  get: (id) => apiRequest(`/cakes/${id}`),
};

export const profileApi = {
  get: () => apiRequest('/profile'),
  update: (payload) =>
    apiRequest('/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
};

export const ordersApi = {
  list: () => apiRequest('/orders'),
  get: (id) => apiRequest(`/orders/${id}`),
  create: (payload) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  cancel: (id) =>
    apiRequest(`/orders/${id}/cancel`, {
      method: 'PATCH',
    }),
};

export const favoritesApi = {
  list: () => apiRequest('/favorites'),
  add: (cake_id) =>
    apiRequest('/favorites', {
      method: 'POST',
      body: JSON.stringify({ cake_id }),
    }),
  remove: (id) =>
    apiRequest(`/favorites/${id}`, {
      method: 'DELETE',
    }),
};

export const reviewsApi = {
  list: () => apiRequest('/reviews'),
  create: (payload) =>
    apiRequest('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id, payload) =>
    apiRequest(`/reviews/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    apiRequest(`/reviews/${id}`, {
      method: 'DELETE',
    }),
};

export const notificationsApi = {
  list: () => apiRequest('/notifications'),
  markAsRead: (id) =>
    apiRequest(`/notifications/${id}/read`, {
      method: 'PATCH',
    }),
};

export const adminApi = {
  stats: () => apiRequest('/admin/stats'),
  cakes: {
    list: () => apiRequest('/admin/cakes'),
    create: (payload) =>
      apiRequest('/admin/cakes', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    update: (id, payload) =>
      apiRequest(`/admin/cakes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
    remove: (id) =>
      apiRequest(`/admin/cakes/${id}`, {
        method: 'DELETE',
      }),
  },
  orders: {
    list: () => apiRequest('/admin/orders'),
    get: (id) => apiRequest(`/admin/orders/${id}`),
    updateStatus: (id, payload) =>
      apiRequest(`/admin/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      }),
  },
  customers: {
    list: () => apiRequest('/admin/customers'),
    get: (id) => apiRequest(`/admin/customers/${id}`),
    create: (payload) =>
      apiRequest('/admin/customers', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    update: (id, payload) =>
      apiRequest(`/admin/customers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
    remove: (id) =>
      apiRequest(`/admin/customers/${id}`, {
        method: 'DELETE',
      }),
  },
  reviews: {
    list: () => apiRequest('/admin/reviews'),
    remove: (id) =>
      apiRequest(`/admin/reviews/${id}`, {
        method: 'DELETE',
      }),
  },
  notifications: {
    list: () => apiRequest('/admin/notifications'),
    markAsRead: (id) =>
      apiRequest(`/admin/notifications/${id}/read`, {
        method: 'PATCH',
      }),
  },
};
