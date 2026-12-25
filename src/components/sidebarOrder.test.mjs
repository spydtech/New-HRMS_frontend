import assert from "node:assert/strict";
import test from "node:test";
import { orderSidebarSections } from "./sidebarOrder.mjs";

test("sidebar sections are ordered and items sorted without mutating input", () => {
  const input = [
    { label: "Support", items: [{ title: "Tickets" }, { title: "Assets" }] },
    { label: "Overview", items: [{ title: "Notifications" }, { title: "Home" }, { title: "Chat" }] },
    { label: "Tasks", items: [{ title: "Task Management" }] },
  ];
  const output = orderSidebarSections(input);
  assert.deepEqual(output.map((section) => section.label), ["Overview", "Tasks", "Support"]);
  assert.deepEqual(output[0].items.map((item) => item.title), ["Home", "Notifications", "Chat"]);
  assert.deepEqual(output[2].items.map((item) => item.title), ["Assets", "Tickets"]);
  assert.equal(input[0].items[0].title, "Tickets");
});
