import { z } from 'zod';
import "dotenv/config.js";

const envSchema = z.object({
  PORT: z.string(),
  DATABASE_URL: z.string(),

  IMAGEKIT_PUBLIC_KEY: z.string(),
  IMAGEKIT_PRIVATE_KEY: z.string(),
  IMAGEKIT_URL_ENDPOINT: z.string(),

  SMTP_HOST: z.string(),
  SMTP_PORT: z.string(),
  SMTP_USER: z.string(),
  SMTP_PASS: z.string()
});

const parseEnvironment = (env: NodeJS.ProcessEnv) => {
  const { success, data, error } = envSchema.safeParse(env);

  if (!success) {
    console.log(error);
    process.exit(1);
  }

  return data;
};

export const env = parseEnvironment(process.env);