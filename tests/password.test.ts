import { describe, expect, it } from "vitest";
import { validatePassword } from "../src/utils/password";

describe("validatePassword", () => {
  it("returns true for a password longer than 8 chars with a number", () => {
    expect(validatePassword("password123")).toBe(true);
  });

  it("returns false for a password that is too short", () => {
    expect(validatePassword("pass1")).toBe(false);
  });

  it("returns false for a password with no numbers", () => {
    expect(validatePassword("passwordlong")).toBe(false);
  });
});
