import { describe, expect, it } from "vitest";
import { registerRouter, registerSchema } from "../register";

describe("registerRouter", () => {
  it("registers a POST /register route", () => {
    const routes = registerRouter.stack.map((layer) => layer.route?.path);
    expect(routes).toContain("/register");
  });
});

describe("registerSchema", () => {
  it("accepts a valid payload", () => {
    const result = registerSchema.safeParse({
      email: "user@example.com",
      password: "password123",
      age: 25,
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = registerSchema.safeParse({
      email: "not-an-email",
      password: "password123",
      age: 25,
    });
    expect(result.success).toBe(false);
  });

  it("rejects a short password", () => {
    const result = registerSchema.safeParse({
      email: "user@example.com",
      password: "short",
      age: 25,
    });
    expect(result.success).toBe(false);
  });

  it("rejects a non-positive age", () => {
    const result = registerSchema.safeParse({
      email: "user@example.com",
      password: "password123",
      age: -1,
    });
    expect(result.success).toBe(false);
  });
});
