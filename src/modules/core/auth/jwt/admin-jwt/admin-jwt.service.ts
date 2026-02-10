import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'

import { AdminJWTPayload } from 'src/types/auth/admin/common'

@Injectable()
export class AdminJwtService {
    constructor(
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
    ) {}

    generateAuthToken({ payload }: { payload: AdminJWTPayload }): string {
        return this.jwtService.sign(payload, {
            secret: this.configService.get<string>('app.adminJwtSecret'),
            expiresIn: this.configService.get<number>('app.adminJwtExpiresIn'),
        })
    }

    decodeAuthToken({ token }: { token: string }): AdminJWTPayload {
        try {
            return this.jwtService.verify(token, {
                secret: this.configService.get<string>('app.adminJwtSecret'),
                ignoreExpiration: false,
            })
        } catch {
            throw new UnauthorizedException('Invalid Token')
        }
    }
}
