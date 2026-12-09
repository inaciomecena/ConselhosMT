import { NestFactory } from "@nestjs/core";
import express from "express";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import helmet from "helmet";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true, bodyParser: false });
  const port = Number(process.env.PORT ?? process.env.API_PORT ?? 3002);
  const host = process.env.HOST ?? "127.0.0.1";
  const prefix = process.env.API_PREFIX ?? "api";
  const version = process.env.API_VERSION ?? "1";

  app.setGlobalPrefix(`${prefix}/v${version}`);
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? "http://localhost:3000").split(",").map((s) => s.trim()),
    credentials: false,
  });
  app.use(express.json({ limit: process.env.API_JSON_BODY_LIMIT ?? "1mb" }));
  app.use(
    express.urlencoded({ limit: process.env.API_URLENCODED_BODY_LIMIT ?? "256kb", extended: true }),
  );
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

  await app.listen(port, host);
  // graceful shutdown
  const signals = ["SIGTERM", "SIGINT"];
  for (const sig of signals) {
    process.on(sig, async () => {
      await app.close();
      process.exit(0);
    });
  }
}
bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Falha na inicialização:", err?.message ?? err);
  process.exit(1);
});
