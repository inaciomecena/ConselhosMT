import { HealthController } from "../src/health/health.controller.js";
import { prisma } from "../src/database/prisma.provider.js";

describe("HealthController", () => {
  it("live returns ok", () => {
    const c = new HealthController();
    expect(c.live()).toEqual({ status: "ok" });
  });

  it("ready returns ready when db available", async () => {
    (prisma as { $queryRaw: (...a: unknown[]) => Promise<unknown> }).$queryRaw = async () => [
      { 1: 1 },
    ];
    const c = new HealthController();
    await expect(c.ready()).resolves.toEqual({ status: "ready" });
  });

  it("ready throws 503 when db unavailable", async () => {
    (prisma as { $queryRaw: (...a: unknown[]) => Promise<unknown> }).$queryRaw = async () => {
      throw new Error("down");
    };
    const c = new HealthController();
    await expect(c.ready()).rejects.toMatchObject({ status: 503 });
  });
});
