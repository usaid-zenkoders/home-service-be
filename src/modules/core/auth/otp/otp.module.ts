// NestJS
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

// Services
import { OtpService } from "./otp.service";

// Entities
import { OtpEntity } from "./entities/otp.entity";
import { OtpRepository } from "./repository/otp.repository";
import { AdminModule } from "src/modules/features/admin/admin.module";

@Module({
  imports: [TypeOrmModule.forFeature([OtpEntity]), AdminModule],
  providers: [OtpService, OtpRepository],
  exports: [OtpService, OtpRepository],
})
export class OtpModule {}
