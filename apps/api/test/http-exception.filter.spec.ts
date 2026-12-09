import { jest } from "@jest/globals";

import { HttpException, HttpStatus } from "@nestjs/common";
import { HttpExceptionFilter } from "../src/common/filters/http-exception.filter.js";

function host() {
  const res: unknown = {
    status: jest.fn().mockReturnThis(),
    type: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };
  const req: unknown = { url: "/api/v1/test?secret=x", requestId: "rid-123", headers: {} };
  const filter = new HttpExceptionFilter();
  return { filter, req, res };
}

describe("HttpExceptionFilter", () => {
  it("maps known HTTP exception", () => {
    const { filter, req, res } = host();
    filter.catch(new HttpException("bad request", HttpStatus.BAD_REQUEST), {
      switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
    });
    expect(res.status).toHaveBeenCalledWith(400);
    const body = res.json.mock.calls[0][0];
    expect(body.type).toBe("about:blank");
    expect(body.status).toBe(400);
    expect(body.code).toBe("BAD_REQUEST");
    expect(body.requestId).toBe("rid-123");
    expect(body.instance).toBe("/api/v1/test");
  });

  it("maps unexpected exception generically", () => {
    const { filter, req, res } = host();
    filter.catch(new Error("boom"), {
      switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
    });
    expect(res.status).toHaveBeenCalledWith(500);
    const body = res.json.mock.calls[0][0];
    expect(body.code).toBe("INTERNAL_ERROR");
    expect(body.title).toBe("Internal server error");
    expect(body.stack).toBeUndefined();
    expect(body.detail).not.toContain("boom");
  });

  it("sets application/problem+json", () => {
    const { filter, req, res } = host();
    filter.catch(new HttpException("not found", HttpStatus.NOT_FOUND), {
      switchToHttp: () => ({ getRequest: () => req, getResponse: () => res }),
    });
    expect(res.type).toHaveBeenCalledWith("application/problem+json");
  });
});
