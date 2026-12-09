import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const req = ctx.getRequest();
    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const response = exception instanceof HttpException ? exception.getResponse() : null;
    const message =
      exception instanceof HttpException ? exception.message : "Internal server error";
    const errors =
      typeof response === "object" &&
      response !== null &&
      "message" in response &&
      Array.isArray((response as { message?: unknown }).message)
        ? (response as { message: unknown[] }).message
        : undefined;
    res
      .status(status)
      .type("application/problem+json")
      .json({
        type: "about:blank",
        title: message,
        status,
        detail: message,
        instance: req.url.split("?")[0],
        code:
          status === 404
            ? "NOT_FOUND"
            : status === 400
              ? "BAD_REQUEST"
              : status === 413
                ? "PAYLOAD_TOO_LARGE"
                : status === 503
                  ? "SERVICE_UNAVAILABLE"
                  : status >= 500
                    ? "INTERNAL_ERROR"
                    : "BAD_REQUEST",
        requestId:
          (req as { requestId?: string }).requestId ?? req.headers["x-request-id"] ?? "generated",
        ...(errors ? { errors } : {}),
      });
  }
}
