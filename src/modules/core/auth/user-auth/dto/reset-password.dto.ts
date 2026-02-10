// Nest JS
import { ApiProperty } from '@nestjs/swagger'

// Class-validator
import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from 'class-validator'

export class ResetPasswordDto {
    @ApiProperty({
        description: 'Email',
        example: 'john.doe@example.com',
    })
    @IsNotEmpty({
        message: 'Email address is required.',
    })
    @IsEmail(
        {},
        {
            message: 'Invalid email address',
        },
    )
    email: string

    @ApiProperty({
        description: 'OTP code',
        example: 22446,
    })
    @IsNotEmpty({
        message: 'OTP code is required.',
    })
    @IsNumber(
        {
            allowNaN: false,
            allowInfinity: false,
            maxDecimalPlaces: 0,
        },
        {
            message: 'OTP code must be an integer number.',
        },
    )
    otpCode: number

    @ApiProperty({
        name: 'new_password',
        description: 'New password',
        example: '#MyNewStrongPassword',
    })
    @IsNotEmpty({ message: 'Password should not be empty.' })
    @IsString({ message: 'Password must be a string.' })
    @MinLength(8, {
        message: 'Password must be at least 8 characters',
    })
    @MaxLength(250, {
        message: 'Password can not be more than 250 characters long.',
    })
    newPassword: string
}
