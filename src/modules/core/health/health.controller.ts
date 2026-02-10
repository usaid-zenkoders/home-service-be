import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("Backend Server Health")
@Controller("health")
export class HealthController {
  @ApiOperation({ summary: "Check server health" })
  @ApiResponse({
    status: 200,
    description: "Server is healthy",
    schema: {
      example: {
        status: "ok",
        message: "🚀 Server is running smoothly!",
        uptime: "12345s",
        timestamp: "2026-01-28T11:30:00.000Z",
      },
    },
  })
  @Get()
  checkHealth() {
    return {
      status: "ok",
      message: "🚀 Server is running smoothly!",
      uptime: process.uptime().toFixed(2) + "s",
      timestamp: new Date().toISOString(),
    };
  }
}
