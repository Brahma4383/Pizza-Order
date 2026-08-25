const BASE_URL = import.meta.env.VITE_API_URL || '/api';

// carries the per-field errors that come back with a 422
export class ApiError extends Error {
  constructor(message, status, fieldErrors) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors || null;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new ApiError('Could not reach the server. Is the backend running on port 5000?', 0);
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload || payload.success === false) {
    throw new ApiError(
      (payload && payload.message) || `Request failed with status ${response.status}.`,
      response.status,
      payload && payload.errors
    );
  }

  return payload.data;
}

export const api = {
  getPizzas: (params = {}, signal) => {
    const query = new URLSearchParams();
    if (params.category) query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    const suffix = query.toString() ? `?${query}` : '';
    return request(`/pizzas${suffix}`, { signal });
  },
  getIngredients: (signal) => request('/ingredients', { signal }),
  getOptions: (signal) => request('/options', { signal }),
  quoteCart: (items, signal) => request('/cart/quote', { method: 'POST', body: { items }, signal }),
  placeOrder: (payload, signal) => request('/orders', { method: 'POST', body: payload, signal }),
  getOrders: (signal) => request('/orders', { signal }),
};
