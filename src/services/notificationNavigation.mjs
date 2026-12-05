export function resolveNotificationDestination(notification, employeeView, role) {
  const link = notification?.link;
  if (!link) return null;
  if (typeof link !== "string" || !link.startsWith("/") || link.startsWith("//") || link.includes("\\")) {
    return { error: "This notification has an unsupported link." };
  }

  const path = link.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  const chat = path.match(/^\/chat\/(?:(group)\/)?([1-9]\d*)$/);
  if (chat) {
    const id = Number(chat[2]);
    if (!Number.isSafeInteger(id)) return { error: "This notification has an invalid chat link." };
    return {
      tab: "Chat",
      conversation: chat[1] ? { kind: "group", group_id: id } : { kind: "dm", user_id: id },
    };
  }

  const project = path.match(/^\/projects\/([1-9]\d*)$/);
  if (project) {
    const projectId = Number(project[1]);
    if (!Number.isSafeInteger(projectId)) return { error: "This notification has an invalid project link." };
    return employeeView ? { tab: "Projects" } : { tab: "Project Detail", projectId };
  }

  const tabs = {
    "/admin/leaves": employeeView ? "Apply Leave" : "Leaves",
    "/employee/leaves": employeeView ? "Apply Leave" : "Leaves",
    "/employee/events": "Events",
    "/feed": "Posts",
    "/admin/it-declarations": employeeView ? "Declaration" : "IT Declarations",
    "/notifications": "Notifications",
    "/admin/notifications": "Notifications",
  };
  if (tabs[path]) return { tab: tabs[path] };

  if (path === "/admin" || path === "/employee" || path === "/hr") {
    if (notification.type === "billing") return { tab: "Account Details" };
    if (notification.type === "broadcast" && /(\bticket\b|\bTIC-\d+)/i.test(notification.title || "")) {
      return { tab: employeeView ? "Tickets" : role === "hr" ? "Project Tickets" : "Ticket Management" };
    }
    return { tab: "Home" };
  }
  return { error: "This notification's destination is not available." };
}
