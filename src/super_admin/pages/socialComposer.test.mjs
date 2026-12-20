import assert from "node:assert/strict";
import test from "node:test";
import { suggestedImageAlt } from "./socialComposer.mjs";

test("image alt is optional and has a useful fallback", () => {
  assert.equal(suggestedImageAlt({ title: "Payroll demo" }), "Payroll demo");
  assert.equal(suggestedImageAlt({ content: "Attendance made easy.\nMore details" }), "Attendance made easy.");
  assert.equal(suggestedImageAlt({ filename: "payroll_dashboard.png" }), "payroll dashboard");
  assert.equal(suggestedImageAlt(), "RubicHR promotional image");
});
