import { join } from "path";
import fs from "fs";

// NestJS
import { ConfigService } from "@nestjs/config";
import {
  TypeOrmModuleAsyncOptions,
  TypeOrmModuleOptions,
} from "@nestjs/typeorm";

// Modules
import { ConfigModule } from "../modules/core/config/config.module";

// Logger
import { Logger } from "@nestjs/common";

export const PostgreSQLConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  useFactory: async (
    configService: ConfigService,
  ): Promise<TypeOrmModuleOptions> => {
    const dbConfig = configService.get("postgres");
    const isProduction = configService.get("NODE_ENV") === "production";

    const options: TypeOrmModuleOptions = {
      type: "postgres",
      host: dbConfig.host,
      port: dbConfig.port,
      username: dbConfig.user,
      password: dbConfig.password,
      database: dbConfig.database,
      migrations: [join(__dirname, "migrations", "*.{ts,js}")],
      entities: [
        join(__dirname, "..", "modules", "**", "entities", "*.entity.{ts,js}"),
      ],
      synchronize: false,
      applicationName: "homeservice-backend",
      cache: isProduction,
      autoLoadEntities: true,
      installExtensions: true,
      logNotifications: true,
      maxQueryExecutionTime: 300,
      logging: isProduction ? ["error"] : ["error"],
      migrationsTableName: "migrations",
      ...(isProduction && {
        ssl: {
          rejectUnauthorized: true, // Enforces verification of the server's SSL certificate
          //   ca: fs
          //     .readFileSync(
          //       join(process.cwd(), "src", "database", "us-east-2-bundle.pem"),
          //     )
          //     .toString(),
        },
      }),
    };

    Logger.log(`[ DataBase ] Host: ${dbConfig.host}`);

    return options;
  },
  inject: [ConfigService],
};
