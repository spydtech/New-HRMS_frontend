const sectionOrder = [
  "Overview", "Tasks", "My Workspace", "Core HR", "Talent & Growth", "Hiring",
  "My Payroll", "Payroll", "Reports & Accounts", "Projects", "Social",
  "Recognition", "Administration", "Support",
];

const overviewOrder = ["Home", "Dashboard", "Hr Dashboard", "Notifications", "Inbox", "Chat"];

export function orderSidebarSections(sections) {
  return sections.map((section) => {
    const items = [...section.items];
    if (section.label === "Overview") {
      items.sort((a, b) => {
        const left = overviewOrder.indexOf(a.title);
        const right = overviewOrder.indexOf(b.title);
        return (left < 0 ? 99 : left) - (right < 0 ? 99 : right) || a.title.localeCompare(b.title);
      });
    } else {
      items.sort((a, b) => a.title.localeCompare(b.title));
    }
    return { ...section, items };
  }).sort((a, b) => {
    const left = sectionOrder.indexOf(a.label);
    const right = sectionOrder.indexOf(b.label);
    return (left < 0 ? 99 : left) - (right < 0 ? 99 : right) || a.label.localeCompare(b.label);
  });
}
