// Nest JS
import { ApiProperty } from "@nestjs/swagger";

// Class-validator
import { IsEmail, IsEnum, IsNotEmpty } from "class-validator";
import { OTP_REASON_ENUM } from "src/types/otp/otp.enum";
import { ACCOUNT_ROLE } from "../../../../../types/common";

export class RequestOTPDTO {
  // Reason

  @ApiProperty({
    description: "Email of the user",
    example: "john.doe@example.com",
    name: "email",
    required: true,
  })
  @IsNotEmpty({
    message: "Email is required.",
  })
  @IsEmail(
    {},
    {
      message: "Please provide a valid email address.",
    },
  )
  email: string;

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
    example: ACCOUNT_ROLE.ADMIN,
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
