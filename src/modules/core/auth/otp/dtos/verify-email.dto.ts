import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsNumber } from 'class-validator'

export class VerifyEmailDTO {
    @ApiProperty({
        description: 'email',
        example: 'john@yopmail.com',
    })
    @IsNotEmpty({
        message: 'Email is required.',
    })
    @IsEmail({}, { message: 'Invalid email address.' })
    email: string

    @ApiProperty({
        description: 'OTP code',
        example: '22446',
    })
    @IsNotEmpty({
        message: 'OTP code required.',
    })
    @IsNumber({}, { message: 'OTP must be an Integer Number.' })
    otpCode: number
}
