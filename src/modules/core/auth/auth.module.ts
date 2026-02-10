import { Module } from "@nestjs/common";

// Modules
import { AdminAuthModule } from "./admin-auth/admin-auth.module";
import { UserAuthModule } from "./user-auth/user-auth.module";
import { OtpModule } from "./otp/otp.module";

// Controllers
import { AuthController } from "./auth.controller";

@Module({
  imports: [OtpModule, UserAuthModule, AdminAuthModule],
  controllers: [AuthController],
})
export class AuthModule {}
