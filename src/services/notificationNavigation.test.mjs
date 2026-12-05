import test from "node:test";
import assert from "node:assert/strict";
import { resolveNotificationDestination as resolve } from "./notificationNavigation.mjs";

test("maps leave, event, post, and billing links to workspace tabs", () => {
  assert.deepEqual(resolve({ link: "/employee/leaves" }, true), { tab: "Apply Leave" });
  assert.deepEqual(resolve({ link: "/admin/leaves" }, false), { tab: "Leaves" });
  assert.deepEqual(resolve({ link: "/employee/events" }, true), { tab: "Events" });
  assert.deepEqual(resolve({ link: "/feed" }, false), { tab: "Posts" });
  assert.deepEqual(resolve({ link: "/admin", type: "billing" }, false), { tab: "Account Details" });
});

test("preserves chat and project identifiers", () => {
  assert.deepEqual(resolve({ link: "/chat/42" }, true), { tab: "Chat", conversation: { kind: "dm", user_id: 42 } });
  assert.deepEqual(resolve({ link: "/chat/group/7" }, false), { tab: "Chat", conversation: { kind: "group", group_id: 7 } });
  assert.deepEqual(resolve({ link: "/projects/5" }, false), { tab: "Project Detail", projectId: 5 });
  assert.deepEqual(resolve({ link: "/projects/5" }, true), { tab: "Projects" });
});

test("handles legacy ticket links and rejects external or unknown links", () => {
  assert.deepEqual(resolve({ link: "/admin", type: "broadcast", title: "New ticket: T-123" }, false), { tab: "Ticket Management" });
  assert.deepEqual(resolve({ link: "/employee", type: "broadcast", title: "Reply on ticket T-123" }, true), { tab: "Tickets" });
  assert.deepEqual(resolve({ link: "/hr", type: "broadcast", title: "New message on DEM-TIC-001" }, false, "hr"), { tab: "Project Tickets" });
  assert.equal(resolve({ link: null }, true), null);
  for (const link of ["https://example.test", "//example.test/path", "/\\example.test", "/unknown"]) {
    assert.ok(resolve({ link }, true).error);
  }
});
