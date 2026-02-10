// Nest JS
import { ApiProperty } from "@nestjs/swagger";

// Class-validator
import { IsEmail, IsEnum, IsNotEmpty, IsNumber } from "class-validator";

// Types
import { ACCOUNT_ROLE } from "src/types/common";
import { OTP_REASON_ENUM } from "src/types/otp/otp.enum";

export class VerifyOtpDTO {
  @ApiProperty({
    description: "email",
    example: "john.doe@example.com",
  })
  @IsNotEmpty({
    message: "Email address is required",
  })
  @IsEmail({}, { message: "Invalid email address." })
  email: string;

  @ApiProperty({
    description: "OTP code",
    example: "22446",
  })
  @IsNotEmpty({
    message: "OTP code is required",
  })
  @IsNumber({}, { message: "OTP code must be an Integer Number." })
  code: number;

  @ApiProperty({
    description: "Reason of requesting OTP",
    example: OTP_REASON_ENUM.FORGOT_PASSWORD,
    examples: [OTP_REASON_ENUM.FORGOT_PASSWORD, OTP_REASON_ENUM.VERIFY_EMAIL],
    enumName: "OTP_REASON_ENUM",
    required: true,
    name: "reason",
    enum: OTP_REASON_ENUM,
  })
  @IsEnum(OTP_REASON_ENUM, {
    message: "Unknown reason, please provide a valid reason.",
  })
  @IsNotEmpty({
    message: "Reason is required.",
  })
  reason: OTP_REASON_ENUM;

  @ApiProperty({
    description: "Role of otp requester",
    example: ACCOUNT_ROLE.HOME_OWNER,
    examples: [
      ACCOUNT_ROLE.ADMIN,
      ACCOUNT_ROLE.HOME_OWNER,
      ACCOUNT_ROLE.SERVICE_PROVIDER,
    ],
    enumName: "ACCOUNT_ROLE",
    required: true,
    name: "role",
    enum: ACCOUNT_ROLE,
  })
  @IsEnum(ACCOUNT_ROLE, {
    message: "Unknown role, please provide a valid role.",
  })
  @IsNotEmpty({
    message: "Role is required.",
  })
  role: ACCOUNT_ROLE;
}
