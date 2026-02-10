import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MaxLength, MinLength } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreateAdminDto {
    @ApiProperty({
        description: 'Full Name',
        example: 'John Doe',
        required: true,
        maxLength: 255,
        type: String,
    })
    @IsString({
        message: 'Full name must be an string.',
    })
    @IsNotEmpty({
        message: 'Full name is required',
    })
    @MaxLength(250, {
        message: 'Full name must be 255 characters or less.',
    })
    @MinLength(3, {
        message: 'Full name must be at least 3 characters long.',
    })
    fullName: string

    @ApiProperty({
        description: 'Email',
        example: 'john.doe@example.com',
        required: true,
        maxLength: 255,
        type: String,
    })
    @IsEmail(
        {
            allow_ip_domain: false,
            allow_utf8_local_part: true,
            require_tld: true,
            ignore_max_length: false,
        },
        {
            message: 'Invalid email, please provide a valid email address.',
        },
    )
    @IsNotEmpty({
        message: 'Email is required',
    })
    @MaxLength(255, {
        message: 'Email must be of 255 characters or less.',
    })
    email: string

    @ApiProperty({
        description: 'Password',
        example: '%MyStrongestP@ssw03d',
        required: true,
        maxLength: 255,
        type: String,
    })
    @IsStrongPassword(
        {
            minLength: 8,
            minLowercase: 1,
            minNumbers: 1,
            minSymbols: 1,
            minUppercase: 1,
        },
        {
            message: 'Password is weak',
        },
    )
    @MaxLength(255, {
        message: 'Password is too long',
    })
    @IsNotEmpty({
        message: 'Password is required',
    })
    password: string

    @ApiProperty({
        description: 'Add Admin Key',
        example: 'KIND_OF_PASSWORD_FOR_CREATING_ADMIN',
        required: true,
        maxLength: 255,
        type: String,
    })
    @IsString({
        message: 'Add Admin Key must be an string.',
    })
    @IsNotEmpty({
        message: 'Add Admin Key is required.',
    })
    @MaxLength(255, {
        message: 'Invalid Add Admin Key.',
    })
    @MinLength(3, {
        message: 'Invalid Add Admin Key.',
    })
    addAdminKey: string
}
