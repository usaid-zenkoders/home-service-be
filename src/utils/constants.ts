import { SwaggerTheme, SwaggerThemeNameEnum } from "swagger-themes";

export const DEFAULT_PAGINATION_LIMIT = 20;
export const LOGGER_COLORS = {
  RESET: "\x1b[0m",
  RED: "\x1b[31m",
  YELLOW: "\x1b[33m",
  GREEN: "\x1b[32m",
};
export const LOGO = `https://go-work-dev-bucket.s3.eu-south-2.amazonaws.com/profile/1769786310132-home-service-logo.svg`;
const FIVE_MINUTES = 5 * 60 * 1000;
export const OTP_EXPIRES_AT = new Date(Date.now() + FIVE_MINUTES).toISOString();

export const SWAGGER_OPTIONS = {
  swaggerOptions: {
    persistAuthorization: true,
    docExpansion: "list",
    filter: true,
    displayRequestDuration: true,
    defaultModelsExpandDepth: -1,
    tryItOutEnabled: true,
  },
  customCss: new SwaggerTheme().getBuffer(SwaggerThemeNameEnum.FEELING_BLUE),

  customSiteTitle: "HomeService API Docs",
};

export const UUID_VALIDATION_ERROR = (field: string) =>
  `${field} must be a valid UUID`;
