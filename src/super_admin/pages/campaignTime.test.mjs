import { test } from "node:test";
import { strict as assert } from "node:assert";
import { campaignDate, campaignLocal, campaignStatus, campaignUtc } from "./campaignTime.mjs";

test("campaign scheduling converts local input to UTC and reads server UTC", () => {
  process.env.TZ = "Asia/Kolkata";
  assert.equal(campaignUtc("2026-12-14T10:00"), "2026-12-14T04:30:00.000Z");
  assert.equal(campaignDate("2026-12-14T04:30:00").toISOString(), "2026-12-14T04:30:00.000Z");
  assert.equal(campaignLocal("2026-12-14T04:30:15"), "2026-12-14T10:00:15");
  assert.equal(campaignUtc(""), null);
});

test("status uses inclusive start and exclusive end", () => {
  const offer = { is_active: true, starts_at: "2026-12-14T04:30:00", ends_at: "2026-12-14T05:30:00" };
  assert.equal(campaignStatus(offer, Date.parse("2026-12-14T04:29:59Z")), "Scheduled");
  assert.equal(campaignStatus(offer, Date.parse("2026-12-14T04:30:00Z")), "Live");
  assert.equal(campaignStatus(offer, Date.parse("2026-12-14T05:30:00Z")), "Expired");
  assert.equal(campaignStatus({ ...offer, is_active: false }), "Paused");
});
