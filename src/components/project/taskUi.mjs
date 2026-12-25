export const taskStatus = (task) => task.task_status || (task.done ? "done" : "todo");

export const canDeleteTask = (task, userId) => !task.assigned_by || task.assigned_by === userId;
export const canEditTask = (task, userId, role) => !task.assigned_by || task.assigned_by === userId || ["super_admin", "company_admin", "admin", "hr_admin", "hr", "manager"].includes(role);

export function taskMetrics(tasks, userId) {
  return {
    total: tasks.length,
    mine: tasks.filter((task) => task.user_id === userId).length,
    inProgress: tasks.filter((task) => taskStatus(task) === "in_progress").length,
    completed: tasks.filter((task) => taskStatus(task) === "done").length,
  };
}

export function filterTasks(tasks, { filter = "all", search = "", userId } = {}) {
  const text = search.toLowerCase().trim();
  return tasks.filter((task) => {
    const matchesFilter = filter === "all" || (filter === "assigned" ? Boolean(task.assigned_by)
      : filter === "mine" ? task.user_id === userId : filter === "standalone" ? !task.project_id
      : filter === "overdue" ? task.due_date && taskStatus(task) !== "done" && new Date(task.due_date).getTime() < Date.now()
      : taskStatus(task) === filter);
    return matchesFilter && (!text || `${task.text} ${task.description || ""} ${task.assignee_name || ""}`.toLowerCase().includes(text));
  });
}
