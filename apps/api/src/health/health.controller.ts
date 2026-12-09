import { Controller, Get, HttpException, HttpStatus } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { prisma } from "../database/prisma.provider.js";

@ApiTags("health")
@Controller("health")
export class HealthController {
  @Get("live")
  @ApiOperation({ summary: "Liveness" })
  live() {
    return { status: "ok" };
  }

  @Get("ready")
  @ApiOperation({ summary: "Readiness" })
  async ready() {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { status: "ready" };
    } catch {
      throw new HttpException({ status: "not_ready" }, HttpStatus.SERVICE_UNAVAILABLE);
    }
  }
}
