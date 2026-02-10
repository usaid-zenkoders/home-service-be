// Nest JS
import { ApiProperty } from '@nestjs/swagger'

// Class-validator
import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator'

export class ForgotPasswordDTO {
    @ApiProperty({
        description: 'Email of the user',
        example: 'john.doe@example.com',
    })
    @IsNotEmpty()
    @IsEmail()
    email: string

    @ApiProperty({
        description: 'OTP code',
        example: 22446,
    })
    @IsNotEmpty()
    @IsNumber()
    otpCode: number

    @ApiProperty({
        description: 'New password',
        example: '#MyNewStrongPassword',
    })
    @IsNotEmpty()
    @IsString()
    newPassword: string
}
