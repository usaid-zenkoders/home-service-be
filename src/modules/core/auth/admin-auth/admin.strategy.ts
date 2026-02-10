// NestJS Common Imports
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

// NestJS Passport Imports
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

// Services

// Entities

// Types
import { AdminJWTPayload } from "src/types/auth/admin/common";

@Injectable()
export class AdminJwtStrategy extends PassportStrategy(Strategy, "admin-jwt") {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.getOrThrow("app.adminJwtSecret"),
      ignoreExpiration: false,
    });
  }

  async validate({ id }: AdminJWTPayload) {
    return { id };
  }
}
