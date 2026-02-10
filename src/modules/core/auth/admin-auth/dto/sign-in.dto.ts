import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class SignInDto {
    @ApiProperty({
        description: 'Email of the user',
        example: 'john@yopmail.com',
    })
    @IsNotEmpty({
        message: 'Email is required',
    })
    @IsString({
        message: 'Invalid credentials.',
    })
    @IsEmail({}, { message: 'Ivalid email address' })
    email: string

    @ApiProperty({
        description: 'Password of the user',
        example: '#MyStrongPassword',
    })
    @IsNotEmpty({
        message: 'Password is required.',
    })
    @IsString({
        message: 'Invalid credentials.',
    })
    password: string
}
