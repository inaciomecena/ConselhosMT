import { jest } from "@jest/globals";

import { RequestIdMiddleware } from "../src/common/middleware/request-id.middleware.js";

describe("RequestIdMiddleware", () => {
  it("generates uuid when missing", () => {
    const mw = new RequestIdMiddleware();
    const req: unknown = { headers: {} };
    const res: unknown = { setHeader: jest.fn() };
    let nextCalled = false;
    mw.use(req, res, () => {
      nextCalled = true;
    });
    expect(nextCalled).toBe(true);
    expect(res.setHeader).toHaveBeenCalledWith("X-Request-ID", req.requestId);
    expect(req.requestId).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("accepts valid external uuid", () => {
    const mw = new RequestIdMiddleware();
    const valid = "123e4567-e89b-12d3-a456-426614174000";
    const req: unknown = { headers: { "x-request-id": valid } };
    const res: unknown = { setHeader: jest.fn() };
    mw.use(req, res, () => {});
    expect(req.requestId).toBe(valid);
  });

  it("rejects invalid external id", () => {
    const mw = new RequestIdMiddleware();
    const req: unknown = { headers: { "x-request-id": "bad<script>" } };
    const res: unknown = { setHeader: jest.fn() };
    mw.use(req, res, () => {});
    expect(req.requestId).not.toBe("bad<script>");
    expect(req.requestId).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("rejects too long id", () => {
    const mw = new RequestIdMiddleware();
    const long = "a".repeat(200);
    const req: unknown = { headers: { "x-request-id": long } };
    const res: unknown = { setHeader: jest.fn() };
    mw.use(req, res, () => {});
    expect(req.requestId).not.toBe(long);
  });
});
