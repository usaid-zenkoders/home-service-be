// NestJS Imports
import { EventEmitterModule } from "@nestjs/event-emitter";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Module } from "@nestjs/common";

// Database Config
import { PostgreSQLConfig } from "./database/orm.config";

// Controllers Imports

// Services Imports

// Modules Imports

import { StorageModule } from "./modules/core/storage/storage.module";
import { ConfigModule } from "./modules/core/config/config.module";

import { IsUniqueConstraint } from "./utils/custom-validation/custom-unique-decorator";

import { ScheduleModule } from "@nestjs/schedule";
import { LoggerModule } from "./modules/core/logger/logger.module";
import { HealthModule } from "./modules/core/health/health.module";
import { AuthModule } from "./modules/core/auth/auth.module";
import { AdminModule } from "./modules/features/admin/admin.module";
import { MailModule } from "./modules/features/mail/mail.module";
import { PropertyModule } from "./modules/features/property/property.module";
import { PropertySpaceModule } from "./modules/features/property/property-space/property-space.module";

@Module({
  imports: [
    // Core Modules
    TypeOrmModule.forRootAsync(PostgreSQLConfig),
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: ".",
      verboseMemoryLeak: true,
    }),
    ScheduleModule.forRoot(),
    StorageModule,
    ConfigModule,
    LoggerModule,
    HealthModule,
    AuthModule,
    AdminModule,
    MailModule,
    PropertyModule,
    PropertySpaceModule,
  ],
  controllers: [],
  providers: [IsUniqueConstraint],
})
export class AppModule {}
