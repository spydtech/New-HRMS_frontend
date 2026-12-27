import assert from "node:assert/strict";
import test from "node:test";
import { feedDate, feedTimeAgo, feedTimeTitle } from "../src/services/feedTime.mjs";

test("legacy India timestamps and explicit UTC give the same relative time", () => {
  const now = Date.parse("2026-12-27T15:40:00Z");
  assert.equal(feedTimeAgo("2026-12-27T21:05:00", now), "5m ago");
  assert.equal(feedTimeAgo("2026-12-27T15:35:00Z", now), "5m ago");
  assert.equal(feedTimeAgo("2026-12-27T21:05:00+05:30", now), "5m ago");
  assert.equal(feedDate("2026-12-27T21:05:00").toISOString(), "2026-12-27T15:35:00.000Z");
});

test("future or invalid dates do not show incorrect ages", () => {
  const now = Date.parse("2026-12-27T15:40:00Z");
  assert.equal(feedTimeAgo("2026-12-27T15:41:00Z", now), "just now");
  assert.equal(feedTimeAgo("invalid", now), "");
  assert.equal(feedTimeAgo(null, now), "");
  assert.notEqual(feedTimeTitle("2026-12-27T15:35:00Z"), "");
});
