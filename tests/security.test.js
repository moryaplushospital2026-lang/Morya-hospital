import assert from "node:assert/strict";
import test from "node:test";
import { getJwtSecret } from "../backend/config/security.js";

test("JWT configuration rejects missing and known development secrets", () => {
  const original = process.env.JWT_SECRET;

  try {
    delete process.env.JWT_SECRET;
    assert.throws(() => getJwtSecret(), /at least 32 characters/);

    process.env.JWT_SECRET = "dev_secret";
    assert.throws(() => getJwtSecret(), /at least 32 characters/);

    process.env.JWT_SECRET = "a".repeat(32);
    assert.equal(getJwtSecret(), "a".repeat(32));
  } finally {
    if (original === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = original;
  }
});
