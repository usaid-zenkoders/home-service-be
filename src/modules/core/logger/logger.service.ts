// src/common/logger/global-logger.service.ts
import { ConsoleLogger, Injectable } from "@nestjs/common";
import { LOGGER_COLORS } from "src/utils/constants";

@Injectable()
export class LoggerService extends ConsoleLogger {
  logRequest(
    method: string,
    url: string,
    duration: number,
    statusCode?: number,
  ) {
    const { GREEN, RED, RESET, YELLOW } = LOGGER_COLORS;
    let emoji = "✅";
    let color = GREEN;

    if (duration > 500) {
      emoji = "⚠️";
      color = RED;
    } else if (duration > 200) {
      emoji = "⚡";
      color = YELLOW;
    }

    const status = statusCode ? ` | Status: ${statusCode}` : "";
    super.log(
      `${color}${emoji} [${method}] ${url}${status} | ⏱ ${duration}ms${RESET} `,
    );
  }
}
