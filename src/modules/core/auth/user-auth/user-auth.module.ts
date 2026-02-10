import { Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";

// Modules

// Services

// Controllers

// Entities
import { OtpEntity } from "../otp/entities/otp.entity";

// Strategies
import { UserJwtStrategy } from "./user.strategy";

// Decorators
import { IsUniqueConstraint } from "src/utils/custom-validation/custom-unique-decorator";
import { UserJwtModule } from "../jwt/user-jwt/user-jwt.module";
import { OtpModule } from "../otp/otp.module";

@Module({
  imports: [TypeOrmModule.forFeature([OtpEntity]), UserJwtModule, OtpModule],
  controllers: [],
  providers: [JwtService, UserJwtStrategy, IsUniqueConstraint],
  exports: [IsUniqueConstraint],
})
export class UserAuthModule {}
