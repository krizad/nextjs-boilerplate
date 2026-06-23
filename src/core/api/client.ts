import { env } from '@/core/config/env';

/**
 * A simple mock/fetch handler or axios-like placeholder
 * that simulates an API client.
 */
export const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    const fullUrl = url.startsWith('http') ? url : `${env.NEXT_PUBLIC_API_URL}${url}`;
    console.log(`[GET] ${fullUrl}`);
    return {} as T;
  },
  post: async <T>(url: string, data: unknown): Promise<T> => {
    const fullUrl = url.startsWith('http') ? url : `${env.NEXT_PUBLIC_API_URL}${url}`;
    console.log(`[POST] ${fullUrl}`, data);
    return {} as T;
  },
};
