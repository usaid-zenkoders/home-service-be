import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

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
    @ApiProperty({
        name: 'fcmToken',
        description: 'Fcm Token',
        example: 'ey2132324123812ehdjksd198e1mn',
    })
    @IsOptional()
    fcmToken: string
}
