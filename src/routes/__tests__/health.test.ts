import { describe, expect, it } from "vitest";
import { healthRouter } from "../health";

describe("healthRouter", () => {
  it("registers a GET /health route", () => {
    const routes = healthRouter.stack.map((layer) => layer.route?.path);
    expect(routes).toContain("/health");
  });
});
