import { Injectable, NestMiddleware } from "@nestjs/common";
import { randomUUID } from "node:crypto";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(
    req: { headers: Record<string, unknown>; requestId?: string },
    res: { setHeader: (k: string, v: string) => void },
    next: () => void,
  ) {
    const incoming = req.headers["x-request-id"];
    const candidate = Array.isArray(incoming) ? incoming[0] : incoming;
    let id: string = randomUUID();
    if (typeof candidate === "string" && candidate.length <= 128 && UUID_RE.test(candidate)) {
      id = candidate;
    }
    req.headers["x-request-id"] = id;
    res.setHeader("X-Request-ID", id);
    req.requestId = id;
    next();
  }
}
