import { ApiProperty } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class LogoutDto {
    @ApiProperty({
        name: 'fcmToken',
        description: 'Fcm Token of the device where user is logged in',
    })
    @IsString({ message: 'Fcm must be of type string' })
    @IsOptional()
    fcmToken?: string
}
