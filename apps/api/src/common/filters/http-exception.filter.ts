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
      (response as any).message &&
      Array.isArray((response as any).message)
        ? (response as any).message
        : undefined;
    res.status(status).json({
      type: "about:blank",
      title: message,
      status,
      detail: message,
      instance: req.url,
      code: exception instanceof HttpException ? "HTTP_ERROR" : "INTERNAL_ERROR",
      requestId: (req as any).requestId ?? req.headers["x-request-id"] ?? "generated",
      ...(errors ? { errors } : {}),
    });
  }
}
