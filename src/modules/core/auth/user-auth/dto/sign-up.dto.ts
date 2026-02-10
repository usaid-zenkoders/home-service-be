import { ApiProperty } from "@nestjs/swagger";
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";
import { isUnique } from "src/decorators/isUnique.decorator";
import { PasswordMatch } from "src/decorators/PasswordMatch.decorator";

export class BaseUserSignUpDto {
  @ApiProperty({
    description: "Email of the user",
    example: "john@yopmail.com",
  })
  @IsNotEmpty()
  @IsEmail({}, { message: "Enter a valid email address" })
  @isUnique(
    { tableName: "users", column: "email" },
    { message: "Email is already registered" },
  )
  @IsString()
  @IsLowercase({ message: "Email should be in lower case" })
  email: string;

  @ApiProperty({
    description: "Password of the user",
    example: "#MyStrongPassword",
  })
  @IsNotEmpty({ message: "Password should not be empty." })
  @IsString({ message: "Password must be a string." })
  @MinLength(8)
  @MaxLength(20)
  password: string;
}
export class BaseAdminSignUpDto {
  @ApiProperty({
    description: "Email of the admin",
    example: "john@yopmail.com",
  })
  @IsNotEmpty()
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsString()
  @IsLowercase({ message: "Email should be in lower case" })
  email: string;

  @ApiProperty({
    description: "Password of the user",
    example: "#MyStrongPassword",
  })
  @IsNotEmpty({ message: "Password should not be empty." })
  @IsString({ message: "Password must be a string." })
  @MinLength(8)
  @MaxLength(20)
  password: string;
}

export class SignUpDto extends BaseUserSignUpDto {
  @ApiProperty({
    description: "Password of the user",
    example: "#MyStrongPassword",
  })
  @IsNotEmpty({ message: "Password should not be empty." })
  @IsString({ message: "Password must be a string." })
  @PasswordMatch("password", { message: "Passwords does not match." })
  confirmPassword: string;
  @ApiProperty({
    description: "Fcm Token",
    example: "ey2132324123812ehdjksd198e1mn",
  })
  @IsOptional()
  fcmToken: string;
}
