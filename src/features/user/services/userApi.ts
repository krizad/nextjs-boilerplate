import { User } from '@/features/user/types';
// import { apiClient } from '@/core/api/client';

export const userApi = {
  getAll: async (): Promise<User[]> => {
    // Simulate an API call with a 1-second delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: '1', name: 'Alice Smith', email: 'alice@example.com' },
          { id: '2', name: 'Bob Johnson', email: 'bob@example.com' },
          { id: '3', name: 'Charlie Brown', email: 'charlie@example.com' },
        ]);
      }, 1000);
    });
  },
};
