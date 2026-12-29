import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, normalizeEmail } from "./email.js";

test("normalizeEmail trims whitespace and lowercases addresses", () => {
  assert.equal(normalizeEmail("  SHOP@Example.COM "), "shop@example.com");
});

test("normalizeEmail rejects non-string input without throwing", () => {
  assert.equal(normalizeEmail({ email: "shop@example.com" }), "");
  assert.equal(normalizeEmail(null), "");
  assert.equal(normalizeEmail(undefined), "");
});

test("isValidEmail accepts conventional and plus-addressed emails", () => {
  assert.equal(isValidEmail("shop@example.com"), true);
  assert.equal(isValidEmail("first.last+orders@example.co.uk"), true);
  assert.equal(isValidEmail("a@x.com"), true);
});

test("isValidEmail rejects missing separators and malformed domains", () => {
  for (const value of [
    "not-an-email",
    "shop@example",
    "@example.com",
    "shop@@example.com",
    "shop@.example.com",
    "shop@example..com",
    "shop@-example.com",
    "shop@example-.com",
    "shop name@example.com",
    "shop@example.c"
  ]) {
    assert.equal(isValidEmail(value), false, value);
  }
});

test("isValidEmail enforces local-part and total address length limits", () => {
  assert.equal(isValidEmail("a".repeat(64) + "@example.com"), true);
  assert.equal(isValidEmail("a".repeat(65) + "@example.com"), false);
  assert.equal(isValidEmail("a".repeat(245) + "@x.com"), false);
  assert.equal(isValidEmail("a".repeat(250) + "@example.com"), false);
});

test("isValidEmail enforces domain label length and syntax", () => {
  assert.equal(isValidEmail("shop@" + "a".repeat(63) + ".com"), true);
  assert.equal(isValidEmail("shop@" + "a".repeat(64) + ".com"), false);
  assert.equal(isValidEmail("shop@example-.com"), false);
});
