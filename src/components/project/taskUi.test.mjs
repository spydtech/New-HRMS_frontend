import assert from "node:assert/strict";
import test from "node:test";
import { canDeleteTask, canEditTask, filterTasks, taskMetrics } from "./taskUi.mjs";

test("task filters and metrics work for standalone and assigned tasks", () => {
  const tasks = [{ id: 1, text: "Payroll", user_id: 2, task_status: "done" }, { id: 2, text: "Attendance", user_id: 3, assigned_by: 2, task_status: "in_progress" }];
  assert.deepEqual(taskMetrics(tasks, 2), { total: 2, mine: 1, inProgress: 1, completed: 1 });
  assert.deepEqual(filterTasks(tasks, { filter: "mine", userId: 2 }).map((task) => task.id), [1]);
  assert.deepEqual(filterTasks(tasks, { filter: "standalone" }).map((task) => task.id), [1, 2]);
  assert.deepEqual(filterTasks(tasks, { search: "attendance" }).map((task) => task.id), [2]);
  assert.equal(canDeleteTask({ assigned_by: 2 }, 3), false);
  assert.equal(canDeleteTask({ assigned_by: 2 }, 2), true);
  assert.equal(canEditTask({ assigned_by: 2 }, 3, "employee"), false);
  assert.equal(canEditTask({ assigned_by: 2 }, 2, "employee"), true);
  assert.equal(canEditTask({ assigned_by: 2 }, 3, "manager"), true);
});
