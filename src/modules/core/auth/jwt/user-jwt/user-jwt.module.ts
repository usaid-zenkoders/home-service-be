// Nest JS
import { JwtModule } from '@nestjs/jwt'
import { Module } from '@nestjs/common'

// Services
import { UserJwtService } from './user-jwt.service'

@Module({
    imports: [JwtModule.register({})],
    providers: [UserJwtService],
    exports: [UserJwtService],
})
export class UserJwtModule {}
