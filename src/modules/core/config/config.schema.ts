import { z } from "nestjs-zod/z";

export const validationSchema = z.object({
  // APP
  TZ: z.string().default("UTC"),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  PORT: z.coerce.number().default(5000),
  ENCRYPTION_KEY: z.string(),
  BYPASS_PASSWORD: z.string(),

  // DATABASE
  POSTGRES_HOST: z.string().default("localhost"),
  POSTGRES_PORT: z.coerce.number().default(5432),
  POSTGRES_USER: z.string().default("root"),
  POSTGRES_PASSWORD: z.string().default("admin123"),
  POSTGRES_DATABASE: z.string().default("eventsDB"),
  POSTGRES_SSL: z.string().default("false"),

  // AWS Credentials
  AWS_ACCESS_KEY_ID: z.string(),
  AWS_SECRET_ACCESS_KEY: z.string(),
  AWS_REGION: z.string().default("us-east-2"),
  S3_BUCKET_NAME: z.string().default("events-app-storage"),

  // Google Credentials
  GOOGLE_MAPS_API_KEY: z.string(),
  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  GOOGLE_WATCH_SECRET: z.string(),
  WEBHOOK_URL: z.string(),

  // USER JWT Credentials
  USER_JWT_SECRET: z.string(),
  USER_JWT_EXPIRY: z.string().default("30 days"),

  // ADMIN JWT Credentials
  ADMIN_JWT_SECRET: z.string(),
  ADMIN_JWT_EXPIRY: z.string().default("30 days"),

  // SMTP Credentials
  SMTP_HOST: z.string(),
  SMTP_PORT: z.string(),
  SMTP_USER: z.string(),
  SMTP_PASSWORD: z.string(),

  // ADMIN DASHBOARD URL
  ADMIN_DASHBOARD_URL: z.string().default("http://localhost:3000"),
});

export type Config = z.infer<typeof validationSchema>;
