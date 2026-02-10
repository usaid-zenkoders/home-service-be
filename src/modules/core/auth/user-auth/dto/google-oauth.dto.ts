import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class GoogleOauthDto {
    @ApiProperty({
        description: 'Google Auth 2.0 OpenID Connect ID Token',
        example: '',
    })
    @IsNotEmpty({ message: 'ID Token should not be empty' })
    @IsString({ message: 'ID Token must be a string' })
    id_token: string

    @ApiProperty({
        description: 'Server Auth Code',
        example: '',
    })
    @IsNotEmpty({ message: 'Server Auth Code can not be empty' })
    @IsString({ message: 'Server Auth Code must be a string' })
    server_auth_code: string
}
