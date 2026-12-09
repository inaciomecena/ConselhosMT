import { prisma, desconectar } from "../src/database/prisma.provider.js";

describe("Prisma provider", () => {
  it("exports prisma instance", () => {
    expect(prisma).toBeDefined();
    expect(typeof prisma.$disconnect).toBe("function");
  });

  it("exports desconectar", () => {
    expect(typeof desconectar).toBe("function");
  });
});
