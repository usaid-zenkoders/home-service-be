import { registerAs } from "@nestjs/config";
import { Logger } from "@nestjs/common";

export default registerAs("app", () => {
  const config = {
    timezone: process.env.TZ || "UTC",
    environment: process.env.NODE_ENV as "development" | "production",
    port: process.env.PORT,
    userJwtSecret: process.env.USER_JWT_SECRET,
    adminJwtSecret: process.env.ADMIN_JWT_SECRET,
    adminJwtExpiresIn: process.env.ADMIN_JWT_EXPIRY,
    encryptionKey: process.env.ENCRYPTION_KEY,
    adminDashboardUrl: process.env.ADMIN_DASHBOARD_URL,
    bypassPassword: process.env.BYPASS_PASSWORD,
  };

  Logger.log(`APP CONFIG:
Environment: ${config.environment}
Port: ${config.port}
Timezone: ${config.timezone}
DashboardUrl: ${config.adminDashboardUrl}
"Directory", ${__dirname}
    `);

  return config;
});
