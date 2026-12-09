import { Test } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../src/app.module";

describe("HTTP", () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.use(
      (
        req: { requestId?: string; headers: Record<string, string> },
        res: { setHeader: (k: string, v: string) => void },
        next: () => void,
      ) => {
        req.requestId = "test-id";
        res.setHeader("X-Request-ID", "test-id");
        next();
      },
    );
    app.setGlobalPrefix("api/v1");
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });

  it("live 200", async () => {
    await request(app.getHttpServer()).get("/api/v1/health/live").expect(200);
  });

  it("404 problem+json", async () => {
    const res = await request(app.getHttpServer()).get("/api/v1/nope").expect(404);
    expect(res.headers["content-type"]).toContain("application/problem+json");
    expect(res.body.code).toBe("NOT_FOUND");
    expect(res.headers["x-request-id"]).toBeDefined();
  });

  it("malformed json 400", async () => {
    const res = await request(app.getHttpServer())
      .post("/api/v1/health/live")
      .set("Content-Type", "application/json")
      .send("{bad")
      .expect(400);
    expect(res.body.code).toBe("BAD_REQUEST");
    expect(res.headers["x-request-id"]).toBeDefined();
  });
});
