import { test } from "node:test";
import assert from "node:assert/strict";
import { acquireCallMedia } from "./callMedia.mjs";

test("retries an interrupted camera request with basic constraints", async () => {
  const stream = {};
  const requests = [];
  const devices = { getUserMedia: async (constraints) => {
    requests.push(constraints);
    if (requests.length === 1) throw Object.assign(new Error("interrupted"), { name: "AbortError" });
    return stream;
  } };
  assert.equal(await acquireCallMedia(devices, "video"), stream);
  assert.deepEqual(requests, [{ audio: true, video: true }, { audio: true, video: true }]);
});

test("does not retry a denied permission", async () => {
  let attempts = 0;
  const denied = Object.assign(new Error("denied"), { name: "NotAllowedError" });
  const devices = { getUserMedia: async () => { attempts += 1; throw denied; } };
  await assert.rejects(acquireCallMedia(devices, "video"), denied);
  assert.equal(attempts, 1);
});

test("audio-only answer does not request the camera", async () => {
  let requested;
  const devices = { getUserMedia: async (constraints) => { requested = constraints; return {}; } };
  await acquireCallMedia(devices, "audio");
  assert.deepEqual(requested, { audio: true, video: false });
});

test("does not retry after the call is cancelled", async () => {
  let attempts = 0;
  const interrupted = Object.assign(new Error("interrupted"), { name: "AbortError" });
  const devices = { getUserMedia: async () => { attempts += 1; throw interrupted; } };
  await assert.rejects(acquireCallMedia(devices, "video", () => false), interrupted);
  assert.equal(attempts, 1);
});

test("reports the device error after bounded retries", async () => {
  let attempts = 0;
  const interrupted = Object.assign(new Error("device unavailable"), { name: "NotReadableError" });
  const devices = { getUserMedia: async () => { attempts += 1; throw interrupted; } };
  await assert.rejects(acquireCallMedia(devices, "video"), interrupted);
  assert.equal(attempts, 3);
});
