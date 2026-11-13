import { test } from "node:test";
import assert from "node:assert/strict";
import { sumTo } from "../src/sum.js";

// BREAK_TEST=true (the workflow's break_test input) expects the wrong total,
// so a dispatched run fails in the "Run tests" step with a readable assertion.
const expected = process.env.BREAK_TEST === "true" ? 5051 : 5050;

test("sumTo(100) is 5050", () => {
  assert.equal(sumTo(100), expected);
});

test("sumTo(0) is 0", () => {
  assert.equal(sumTo(0), 0);
});
