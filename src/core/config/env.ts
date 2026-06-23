import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    // Add server-side environment variables here
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.string().default('http://localhost:3000'),
    NEXT_PUBLIC_API_URL: z.string().default('http://localhost:3000/api'),
    NEXT_PUBLIC_ENABLE_MOCK_API: z
      .string()
      .optional()
      .transform((s) => s === 'true')
      .default(true),
  },
  // For Next.js >= 13.4.4, you need to destructure client variables manually
  experimental__runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_ENABLE_MOCK_API: process.env.NEXT_PUBLIC_ENABLE_MOCK_API,
  },
});
