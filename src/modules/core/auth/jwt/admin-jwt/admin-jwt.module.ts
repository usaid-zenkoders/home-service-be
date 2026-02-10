// Nest JS
import { JwtModule } from '@nestjs/jwt'
import { Module } from '@nestjs/common'

// Services
import { AdminJwtService } from './admin-jwt.service'

@Module({
    imports: [JwtModule.register({})],
    providers: [AdminJwtService],
    exports: [AdminJwtService],
})
export class AdminJwtModule {}
