// NestJS
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UsePipes,
  ValidationPipe,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

// Services
import { AdminAuthService } from "./admin-auth.service";

// DTOs
import { ResetPasswordDto } from "./dto/reset-password.dto";
import { CreateAdminDto } from "./dto/create-admin.dto";
import { SignInDto } from "./dto/sign-in.dto";
import { BaseAdminSignUpDto } from "../user-auth/dto/sign-up.dto";

@ApiTags("Auth - Admin")
@Controller("auth/admin")
export class AdminAuthController {
  constructor(private readonly adminAuthService: AdminAuthService) {}
  @ApiOperation({ summary: "If admin exist return otherwise create " })
  @Post("")
  async create(@Body() payload: BaseAdminSignUpDto) {
    return this.adminAuthService.signUp(payload);
  }
  /**
   * @description Admin Sign In
   * @param {SignInDto} payload
   * @returns {ReturnType<typeof this.adminAuthService.signIn>} payload
   */
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Admin Sign In" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Signed In Successfully",
    example: {
      message: "Signed in successfully",
      token: "jwt.token.here",
      user: {
        id: "UUID",
        fullName: "John Doe",
        email: "john@yopmail.com",
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: "Invalid Credentials or Payload",
    example: {
      message: "Invalid Credentials",
      statusCode: HttpStatus.BAD_REQUEST,
    },
  })
  @Post("/sign-in")
  signIn(
    @Body() payload: SignInDto,
  ): ReturnType<typeof this.adminAuthService.signIn> {
    return this.adminAuthService.signIn(payload);
  }
  /**
   * @description Reset Admin Password
   */
  @ApiOperation({ summary: "Admin Reset password" })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: "Password Reset Successfully",
    example: {
      message: "Password Reset Successfully",
      success: true,
    },
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: "Internal Server Error",
    example: {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: "Internal server error",
    },
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: "Invalid Credentials or Payload",
    example: {
      message: "Invalid Credentials",
      statusCode: HttpStatus.BAD_REQUEST,
    },
  })
  @ApiBody({ type: ResetPasswordDto })
  @Post("/reset-password")
  @UsePipes(ValidationPipe)
  @HttpCode(HttpStatus.OK)
  async resetPassword(
    @Body() payload: ResetPasswordDto,
  ): ReturnType<typeof this.adminAuthService.resetPassword> {
    return await this.adminAuthService.resetPassword(payload);
  }
}
