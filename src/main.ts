// NestJS Imports
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";

import { useContainer } from "class-validator";

// Modules Imports
import { AppModule } from "./app.module";

// Types Imports
import { AuthorizationHeader } from "./types/common";
import { LoggingInterceptor } from "./modules/core/logger/logger.interceptor";
import { LoggerService } from "./modules/core/logger/logger.service";
import { SWAGGER_OPTIONS } from "./utils/constants";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { logger: new LoggerService() },
  );

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.enableCors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  });
  const logger = app.get(LoggerService);

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.useGlobalInterceptors(new LoggingInterceptor(logger));

  // SWAGGER DOCUMENTATION CONFIGURATION
  const config = new DocumentBuilder()
    .setTitle("HomeService Backend")
    .setDescription("HomeService Backend REST APIs Documentation")
    .setVersion("1.0")
    .addBearerAuth(
      { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      AuthorizationHeader.BEARER,
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document, SWAGGER_OPTIONS);

  await app.listen(process.env.PORT || 3000);

  Logger.log(
    `🚀 Server is up and running on port ${process.env.PORT}`,
    "Bootstrap",
  );
}

bootstrap(); //
