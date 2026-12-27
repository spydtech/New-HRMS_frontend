import assert from "node:assert/strict";
import test from "node:test";
import { createInFlight } from "../src/services/inFlight.mjs";
import { avatarUrl } from "../src/services/avatar.mjs";

test("coalesces identical requests and clears completed or failed requests", async () => {
  const shared = createInFlight();
  let calls = 0;
  const first = shared("profile", async () => ++calls);
  assert.equal(first, shared("profile", async () => ++calls));
  assert.equal(await first, 1);
  assert.equal(await shared("profile", async () => ++calls), 2);
  await assert.rejects(shared("error", async () => { throw new Error("failed"); }));
  assert.equal(await shared("error", async () => 3), 3);
});

test("separates different request keys and generates local avatar data", async () => {
  const shared = createInFlight();
  assert.deepEqual(await Promise.all([shared("a", async () => 1), shared("b", async () => 2)]), [1, 2]);
  const image = avatarUrl("Jane Doe");
  assert.ok(image.startsWith("data:image/svg+xml,"));
  assert.match(decodeURIComponent(image), />JD</);
});
