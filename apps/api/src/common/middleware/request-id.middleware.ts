import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const incoming = req.headers["x-request-id"];
    const candidate = Array.isArray(incoming) ? incoming[0] : incoming;
    let id = randomUUID();
    if (typeof candidate === "string" && candidate.length <= 128 && UUID_RE.test(candidate)) {
      id = candidate;
    }
    req.headers["x-request-id"] = id as any;
    res.setHeader("X-Request-ID", id);
    (req as any).requestId = id;
    next();
  }
}
