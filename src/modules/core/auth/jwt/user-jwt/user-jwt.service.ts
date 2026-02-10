import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

import { UserJWTPayload } from "src/types/auth/user/common";

interface DecodedJWT {
  /**
   * Issued At in seconds
   */
  iat: number;

  /**
   * Expiry in seconds
   */
  exp: number;
}

@Injectable()
export class UserJwtService {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  generateAuthToken({ payload }: { payload: UserJWTPayload }): string {
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>("app.userJwtSecret"),
      expiresIn: this.configService.get<number>("app.userJwtExpiresIn"),
    });
  }

  /**
   * Use this to decode and verify JWT token of a user.
   */
  decodeAuthToken({ token }: { token: string }): UserJWTPayload {
    try {
      return this.jwtService.verify(token, {
        secret: this.configService.get<string>("app.userJwtSecret"),
        ignoreExpiration: false,
      });
    } catch {
      throw new UnauthorizedException("Invalid Token");
    }
  }

  /**
   * THIS ONLY DECODES JWT TOKEN, AND DOES NOT VERIFY IT
   */
  decodeJWTToken<T = DecodedJWT>({ token }: { token: string }): T {
    try {
      return this.jwtService.decode(token, {
        json: true,
      });
    } catch {
      throw new UnauthorizedException("Invalid Token");
    }
  }
}
