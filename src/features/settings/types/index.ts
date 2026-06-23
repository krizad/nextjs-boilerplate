import { z } from 'zod';

export const userPreferencesSchema = z.object({
  displayName: z.string().min(2, 'Display name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  emailNotifications: z.boolean(),
  marketingEmails: z.boolean(),
});

export type UserPreferences = z.infer<typeof userPreferencesSchema>;
