// NestJS Common Imports
import { Injectable } from "@nestjs/common";

// NestJS Config Service Import
import { ConfigService } from "@nestjs/config";

// NestJS Passport Imports
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class UserJwtStrategy extends PassportStrategy(Strategy, "user-jwt") {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.getOrThrow("app.userJwtSecret"),
      ignoreExpiration: false,
    });
  }

  async validate() {
    return;
  }
}
