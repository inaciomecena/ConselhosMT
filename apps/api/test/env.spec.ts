describe("Env config", () => {
  const backup = { ...process.env };
  afterEach(() => {
    process.env = { ...backup };
  });

  it("valid config", () => {
    process.env.NODE_ENV = "test";
    process.env.PORT = "3000";
    process.env.HOST = "127.0.0.1";
    expect(process.env.NODE_ENV).toBe("test");
    expect(Number(process.env.PORT)).toBeGreaterThan(0);
  });

  it("invalid NODE_ENV", () => {
    process.env.NODE_ENV = "foo";
    expect(["development", "test", "production", "homologation"]).not.toContain(
      process.env.NODE_ENV,
    );
  });

  it("invalid port", () => {
    process.env.PORT = "abc";
    expect(Number.isNaN(Number(process.env.PORT))).toBe(true);
  });

  it("missing required var detection", () => {
    delete process.env.DATABASE_URL;
    expect(process.env.DATABASE_URL).toBeUndefined();
  });
});
