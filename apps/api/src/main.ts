import { NestFactory } from "@nestjs/core";
import { randomUUID as cryptoRandomUUID } from "node:crypto";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import helmet from "helmet";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true, bodyParser: false });

  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app.use((req: any, res: any, next: any) => {
    const incoming = req.headers?.["x-request-id"];
    const candidate = Array.isArray(incoming) ? incoming[0] : incoming;
    let id: string = cryptoRandomUUID();
    if (typeof candidate === "string" && candidate.length <= 128 && UUID_RE.test(candidate)) {
      id = candidate;
    }
    req.headers["x-request-id"] = id;
    res.setHeader("X-Request-ID", id);
    req.requestId = id;
    next();
  });
  const port = Number(process.env.PORT ?? process.env.API_PORT ?? 3002);
  const host = process.env.HOST ?? "127.0.0.1";
  const prefix = process.env.API_PREFIX ?? "api";
  const version = process.env.API_VERSION ?? "1";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (app as any).useBodyParser("json", { limit: process.env.API_JSON_BODY_LIMIT ?? "1mb" });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (app as any).useBodyParser("urlencoded", {
    limit: process.env.API_URLENCODED_BODY_LIMIT ?? "256kb",
    extended: true,
  });

  app.setGlobalPrefix(`${prefix}/v${version}`);
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? "http://localhost:3000").split(",").map((s) => s.trim()),
    credentials: false,
  });
  app.use(helmet());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
    }),
  );

  if (process.env.NODE_ENV !== "production") {
    const config = new DocumentBuilder()
      .setTitle("Plataforma Integrada de Gestão de Conselhos Estaduais e Municipais")
      .setDescription("API do serviço de negócio e autorização.")
      .setVersion("1.0.0")
      .addTag("health")
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("docs", app, document, { jsonDocumentUrl: "openapi.json" });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app.use((err: any, req: any, res: any, next: any) => {
    if (err) {
      const status = err.status || err.statusCode || 500;
      const code =
        status === 413 ? "PAYLOAD_TOO_LARGE" : status === 400 ? "BAD_REQUEST" : "INTERNAL_ERROR";
      res
        .status(status)
        .type("application/problem+json")
        .json({
          type: "about:blank",
          title:
            status === 413
              ? "Payload Too Large"
              : status === 400
                ? "Bad Request"
                : "Internal Server Error",
          status,
          detail: status >= 500 ? "Internal server error" : err.message || "Bad request",
          instance: req.url,
          code,
          requestId: req.requestId ?? req.headers?.["x-request-id"] ?? "generated",
        });
      return;
    }
    next();
  });
  await app.listen(port, host);

  const signals = ["SIGTERM", "SIGINT"];
  for (const sig of signals) {
    process.on(sig, async () => {
      await app.close();
      process.exit(0);
    });
  }
}
bootstrap().catch((err) => {
  console.error("Falha na inicialização:", err?.message ?? err);
  process.exit(1);
});
