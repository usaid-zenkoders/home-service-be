// Nest JS
import { ApiProperty } from "@nestjs/swagger";

// Class-validator
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from "class-validator";

export class ResetPasswordDto {
  @ApiProperty({
    description: "Email",
    example: "john.doe@example.com",
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: "OTP code",
    example: 22446,
  })
  @IsNotEmpty()
  @IsNumber()
  code: number;

  @ApiProperty({
    description: "New password",
    example: "%MyStrongestP@##w03d",
  })
  @IsNotEmpty({ message: "Password should not be empty." })
  @IsString({ message: "Password must be a string." })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  @MaxLength(250, {
    message: "Password can not be more than 250 characters long.",
  })
  @Matches(/[a-z]/, {
    message: "Password must contain at least one lowercase letter.",
  })
  @Matches(/[A-Z]/, {
    message: "Password must contain at least one uppercase letter.",
  })
  @Matches(/\d/, { message: "Password must contain at least one number." })
  @Matches(/[@$!%*?&]/, {
    message: "Password must contain at least one special character.",
  })
  newPassword: string;
}
