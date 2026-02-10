// src/common/logger/logging.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { LoggerService } from "./logger.service";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();

    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - now;
          const statusCode = context.switchToHttp().getResponse().statusCode;
          this.logger.logRequest(method, url, duration, statusCode);
        },
        error: () => {
          const duration = Date.now() - now;
          const statusCode = context.switchToHttp().getResponse().statusCode;
          this.logger.logRequest(method, url, duration, statusCode);
        },
      }),
    );
  }
}
