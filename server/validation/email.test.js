import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, normalizeEmail } from "./email.js";

test("normalizeEmail trims whitespace and lowercases addresses", () => {
  assert.equal(normalizeEmail("  SHOP@Example.COM "), "shop@example.com");
});

test("normalizeEmail rejects non-string input without throwing", () => {
  assert.equal(normalizeEmail({ email: "shop@example.com" }), "");
});

test("isValidEmail accepts a conventional address", () => {
  assert.equal(isValidEmail("shop@example.com"), true);
});

test("isValidEmail rejects malformed and oversized values", () => {
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("shop@example"), false);
  assert.equal(isValidEmail("a".repeat(245) + "@x.com"), false);
});
