/**
 * Fetch-based API client with error handling and retry logic
 */

export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data?: any
  ) {
    super(`API Error: ${status} ${statusText}`);
    this.name = 'ApiError';
  }
}

interface RequestConfig extends RequestInit {
  retry?: number;
  retryDelay?: number;
}

const API_BASE_URL = '';

/**
 * Make an API request with automatic retry logic
 */
async function fetchWithRetry(
  url: string,
  config: RequestConfig = {}
): Promise<Response> {
  const { retry = 3, retryDelay = 1000, ...fetchConfig } = config;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < retry; attempt++) {
    try {
      const response = await fetch(url, fetchConfig);
      
      // Don't retry on client errors (4xx)
      if (response.status >= 400 && response.status < 500) {
        return response;
      }
      
      // Retry on server errors (5xx) or network errors
      if (response.ok || attempt === retry - 1) {
        return response;
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)));
    } catch (error) {
      lastError = error as Error;
      if (attempt === retry - 1) {
        throw lastError;
      }
      await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)));
    }
  }

  throw lastError || new Error('Request failed');
}

/**
 * Process API response
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(response.status, response.statusText, errorData);
  }

  const contentType = response.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return response.json();
  }

  return response.text() as any;
}

/**
 * GET request
 */
export async function get<T>(
  endpoint: string,
  config?: RequestConfig
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetchWithRetry(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  });

  return handleResponse<T>(response);
}

/**
 * POST request
 */
export async function post<T>(
  endpoint: string,
  data?: any,
  config?: RequestConfig
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetchWithRetry(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
    ...config,
  });

  return handleResponse<T>(response);
}

/**
 * PUT request
 */
export async function put<T>(
  endpoint: string,
  data?: any,
  config?: RequestConfig
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetchWithRetry(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
    ...config,
  });

  return handleResponse<T>(response);
}

/**
 * PATCH request
 */
export async function patch<T>(
  endpoint: string,
  data?: any,
  config?: RequestConfig
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetchWithRetry(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
    ...config,
  });

  return handleResponse<T>(response);
}

/**
 * DELETE request
 */
export async function del<T>(
  endpoint: string,
  config?: RequestConfig
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetchWithRetry(url, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  });

  return handleResponse<T>(response);
}

// Example usage:
// import { get, post } from '@/lib/api-client';
//
// const users = await get<User[]>('/api/users');
// const newUser = await post<User>('/api/users', { name: 'John', email: 'john@example.com' });
