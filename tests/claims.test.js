const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleClaims, filterClaims, summarizeClaims, validateClaim } = require("../lib/claims");

test("filters claims by status", () => {
  assert.equal(filterClaims(sampleClaims, { status: "Approved" }).length, 2);
});
test("searches claims by id, policyholder, and type", () => {
  assert.equal(filterClaims(sampleClaims, { query: "clm-1003" })[0].type, "Annuity");
  assert.equal(filterClaims(sampleClaims, { query: "disability" }).length, 2);
});
test("summarizes claims", () => {
  const s = summarizeClaims(sampleClaims);
  assert.equal(s.total, 6);
  assert.equal(s.inReview, 2);
  assert.ok(s.totalAmount > 0);
});
test("validates new claims", () => {
  assert.deepEqual(validateClaim({ policyholder: "Sample", type: "Life", amount: 100 }), []);
  assert.equal(validateClaim({ policyholder: "", type: "", amount: 0 }).length, 3);
});
