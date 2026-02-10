// NestJS
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { OtpService } from "./otp/otp.service";
import { RequestOTPDTO } from "./otp/dtos/request-otp.dto";
import { VerifyOtpDTO } from "./otp/dtos/verify-otp.dto";

@ApiTags("Common Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly otpService: OtpService) {}

  /**
   * @description Send OTP to Email
   * @param {RequestOTPDTO} payload
   * @returns {ReturnType<typeof this.authService.send>}
   */
  @ApiOperation({
    summary: "Send OTP to Email",
  })
  @ApiBody({ type: RequestOTPDTO })
  @Post("/send-otp")
  @UsePipes(ValidationPipe)
  @HttpCode(HttpStatus.OK)
  async requestOTP(
    @Body() { email, reason, role }: RequestOTPDTO,
  ): ReturnType<typeof this.otpService.send> {
    return await this.otpService.send({ email, reason, role });
  }

  @ApiOperation({
    summary: "Verify if OTP Code is correct.",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "OTP has been verified and correct",
    example: {},
  })
  @Patch("/verify-otp")
  @UsePipes(ValidationPipe)
  @HttpCode(HttpStatus.OK)
  async verifyOtp(
    @Body() { email, code, reason, role }: VerifyOtpDTO,
  ): ReturnType<typeof this.otpService.verify> {
    return await this.otpService.verify({
      email,
      code,
      reason,
      generatedFor: role,
      markAsUsed: false,
    });
  }
}
