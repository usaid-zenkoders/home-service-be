import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtService } from "@nestjs/jwt";
import { Module } from "@nestjs/common";

// Modules
// Services
import { AdminAuthService } from "./admin-auth.service";
import { OtpService } from "../otp/otp.service";

// Controllers
import { AdminAuthController } from "./admin-auth.controller";

// Entities
import { OtpEntity } from "../otp/entities/otp.entity";

// Strategies
import { AdminJwtStrategy } from "./admin.strategy";
import { OtpRepository } from "../otp/repository/otp.repository";
import { AdminEntity } from "src/modules/features/admin/entities/admin.entity";
import { AdminJwtService } from "../jwt/admin-jwt/admin-jwt.service";
import { AdminModule } from "src/modules/features/admin/admin.module";
@Module({
  imports: [TypeOrmModule.forFeature([OtpEntity, AdminEntity]), AdminModule],
  controllers: [AdminAuthController],
  providers: [
    AdminAuthService,
    JwtService,
    AdminJwtStrategy,
    OtpService,
    OtpRepository,
    AdminJwtService,
  ],
  exports: [AdminAuthService],
})
export class AdminAuthModule {}
