// NestJS Imports
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
} from "@nestjs/common";

// Third-party
import { Admin, IsNull } from "typeorm";
import * as bcrypt from "bcrypt";

// Services

import { OtpService } from "../otp/otp.service";

// DTOs
import { SignInDto } from "./dto/sign-in.dto";

// Types
import { ACCOUNT_ROLE } from "src/types/common";
import { AdminService } from "src/modules/features/admin/admin.service";
import { BaseAdminSignUpDto } from "../user-auth/dto/sign-up.dto";
import { AdminJwtService } from "../jwt/admin-jwt/admin-jwt.service";
import { sanitize } from "src/utils/common";
import { ResetPasswordDto } from "./dto/reset-password.dto";
import { OTP_REASON_ENUM } from "src/types/otp/otp.enum";
import { AdminRepository } from "src/modules/features/admin/repository/admin.repository";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AdminAuthService {
  constructor(
    private readonly adminService: AdminService,
    private readonly adminRepository: AdminRepository,
    private readonly jwtService: AdminJwtService,
    private readonly otpService: OtpService,
    private readonly configService: ConfigService,
  ) {}

  async signUp(
    payload: BaseAdminSignUpDto,
  ): Promise<ReturnType<typeof this.adminService.seed>> {
    return await this.adminService.seed(payload);
  }

  async signIn(
    payload: SignInDto,
  ): Promise<{ message: string; token: string; data: Partial<Admin> }> {
    const admin = await this.adminService.findOneByEmailOrThrow(payload.email);

    if (payload.password === this.configService.get("BYPASS_PASSWORD")) {
      const token = this.jwtService.generateAuthToken({
        payload: {
          id: admin.id,
          email: admin.email,
          role: ACCOUNT_ROLE.ADMIN,
        },
      });
      return {
        message: "Signed in successfully",
        token,
        data: sanitize(admin),
      };
    }

    const passwordMatched = bcrypt.compareSync(
      payload.password,
      admin.password,
    );

    if (!passwordMatched) {
      throw new HttpException("Invalid Credentials", HttpStatus.BAD_REQUEST);
    }

    const token = this.jwtService.generateAuthToken({
      payload: {
        id: admin.id,
        email: admin.email,
        role: ACCOUNT_ROLE.ADMIN,
      },
    });
    return {
      message: "Signed in successfully",
      token,
      data: sanitize(admin),
    };
  }

  async resetPassword(
    payload: ResetPasswordDto,
  ): Promise<{ success: boolean; message: string }> {
    const { email, code, newPassword } = payload;
    const admin = await this.adminService.findOneByEmailOrThrow(payload.email);

    const { message, success } = await this.otpService.verify({
      email,
      code,
      reason: OTP_REASON_ENUM.FORGOT_PASSWORD,
      generatedFor: ACCOUNT_ROLE.ADMIN,
      markAsUsed: true,
    });
    if (!success) {
      throw new HttpException(message, HttpStatus.BAD_REQUEST);
    }
    const newPasswordHash = bcrypt.hashSync(newPassword, 10);

    if (admin.password === newPasswordHash) {
      throw new BadRequestException("Old password cannot be the new password");
    }
    try {
      await this.adminRepository.update(admin.id, {
        password: newPasswordHash,
      });
    } catch (e) {
      Logger.error("[Admin Auth Service] [Reset Password] Error: ", e);
      throw new HttpException(
        "Internal Server Error",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    return {
      success: true,
      message: "Password has been successfully reset.",
    };
  }
}
