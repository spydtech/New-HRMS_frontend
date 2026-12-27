import axios from "axios";
import { PRODUCTION_API_URL } from "./productionApi.mjs";
import { createInFlight } from "./inFlight.mjs";

export const API_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? PRODUCTION_API_URL : "http://localhost:8000/api/v1")
).replace(/\/+$/, "");
export const WS_CHAT_URL = API_URL.replace(/^http/, "ws") + "/chat";

// Do NOT set a default Content-Type. Axios picks the right one automatically:
// - JSON object → application/json
// - FormData → multipart/form-data
const api = axios.create({ baseURL: API_URL, timeout: 30000 });
const TIMESHEET_BASE = "/timesheet-settings";
const inFlight = createInFlight();
const sharedGet = (url, params) => {
  const key = JSON.stringify([url, params || {}, localStorage.getItem("token") || localStorage.getItem("employeeJwt")]);
  return inFlight(key, () => api.get(url, params ? { params } : undefined));
};


api.interceptors.request.use(
  (config) => {
    config.metadata = { started: performance.now() };
    const token =
      localStorage.getItem("token") || localStorage.getItem("employeeJwt");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV && response.config?.metadata?.started) {
      const duration = Math.round(performance.now() - response.config.metadata.started);
      if (duration >= 500) console.warn(`[API] ${response.config.method?.toUpperCase()} ${response.config.url}: ${duration}ms`);
    }
    return response;
  },
  (error) => {
    if (import.meta.env.DEV && error.config?.metadata?.started) {
      const duration = Math.round(performance.now() - error.config.metadata.started);
      console.warn(`[API] ${error.config.method?.toUpperCase()} ${error.config.url}: ${duration}ms (${error.response?.status || error.code || "network"})`);
    }
    if (error.response?.status === 401 && !error.config?.skipAuthRedirect) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("lastLogin");
      localStorage.removeItem("employeeJwt");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
  getProfile: () => sharedGet("/auth/profile"),
  // Update profile image using the existing profile API
 uploadProfileImage: async (formData) => {
  const file = formData.get("profile_image");

  if (!file || !(file instanceof File)) {
    throw new Error("Please select a valid profile image.");
  }

  const base64Image = await new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () =>
      reject(new Error("Unable to read the selected image."));

    reader.readAsDataURL(file);
  });

  return api.put("/auth/profile", {
    profile_image: base64Image,
  });
},
  getAllUsers: () => api.get("/auth/all-users"),
  updateProfile: (userData) => api.put("/auth/profile", userData),
  changePassword: (passwordData) =>
    api.post("/auth/change-password", passwordData),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (data) => api.post("/auth/reset-password", data),
  logout: () => api.post("/auth/logout", null, { timeout: 5000, skipAuthRedirect: true }),
};

export const themePreferencesAPI = {
  get: () => api.get("/preferences/theme"),
  update: (scope, data) => api.put(`/preferences/theme/${scope}`, data),
};

export const superAdminAPI = {
  getAllUsers: (params) => api.get("/super-admin/users", { params }),
  getUserById: (id) => api.get(`/super-admin/users/${id}`),
  createUser: (userData) => api.post("/super-admin/users", userData),
  updateUser: (id, userData) => api.put(`/super-admin/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/super-admin/users/${id}`),
  getUserActivity: (id, params) =>
    api.get(`/super-admin/users/${id}/activity`, { params }),
  resetUserPassword: (id, passwordData) =>
    api.post(`/super-admin/users/${id}/reset-password`, passwordData),
  getStatistics: () => api.get("/super-admin/statistics"),
};

export const employeesAPI = {
  getAll: () => sharedGet("/employee/getAllEmployee"),
  register: (employeeData) => api.post("/employee/register", employeeData),
  update: (employeeId, employeeData) =>
    api.put(`/employee/update/${employeeId}`, employeeData),
  delete: (employeeId) => api.delete(`/employee/delete/${employeeId}`),
  getById: (employeeId) => api.get(`/employee/${employeeId}`),
  updatePassword: (email, data) => api.put(`/employee/password/${encodeURIComponent(email)}`, data),
};

export const educationAPI = {
  fetch: () => api.get("/education/fetchEducation"),
  saveOrUpdate: (payload) => api.post("/education/saveOrUpdate", payload),
  delete: (educationId) =>
    api.delete("/education/delete", {
      params: educationId ? { education_id: educationId } : {},
    }),
};

export const documentsAPI = {
  getByEmployee: (employeeId) => api.get(`/aadhar/get/${employeeId}`),
  save: (formData) => api.post("/aadhar/save", formData),
  update: (formData) => api.put("/aadhar/update", formData),
  remove: (employeeId, idType) => api.delete(`/aadhar/${employeeId}/${idType}`),
  reviewQueue: (params) => api.get("/aadhar/reviews", { params }),
  review: (id, data) => api.put(`/aadhar/reviews/${id}`, data),
  reviewFile: (id) => api.get(`/aadhar/reviews/${id}/file`, { responseType: "blob" }),
};

export const attendanceAPI = {
  getAll: () => sharedGet("/attendance"),
  create: (payload) => api.post("/attendance", payload),
  complete: (id, payload) => api.patch(`/attendance/${id}`, payload),
};

export const locationsAPI = {
  getConsent: () => api.get("/locations/consent"),
  updateConsent: (enabled) => api.put("/locations/consent", { enabled }),
  submitSample: (payload) => api.post("/locations/samples", payload),
  getCurrent: () => api.get("/locations/current"),
  getKafkaStatus: () => api.get("/locations/kafka-status"),
};

export const performanceAPI = {
  listReviews: (params = {}) => api.get("/performance/reviews", { params }),
  createReview: (payload) => api.post("/performance/reviews", payload),
  updateReview: (id, payload) => api.patch(`/performance/reviews/${id}`, payload),
};

export const peopleGrowthAPI = {
  analytics: () => api.get("/people/analytics"),
  skills: (params = {}) => api.get("/people/skills", { params }),
  skillsDirectory: () => api.get("/people/skills/directory"),
  addSkill: (payload) => api.post("/people/skills", payload),
  deleteSkill: (id) => api.delete(`/people/skills/${id}`),
  matches: () => api.get("/people/matches"),
  createInternalRole: (payload) => api.post("/people/internal-roles", payload),
  deleteInternalRole: (id) => api.delete(`/people/internal-roles/${id}`),
  colleagues: () => api.get("/people/colleagues"),
  objectives: () => api.get("/people/objectives"),
  createObjective: (payload) => api.post("/people/objectives", payload),
  updateObjective: (id, payload) => api.patch(`/people/objectives/${id}`, payload),
  feedback: () => api.get("/people/feedback"),
  createFeedback: (payload) => api.post("/people/feedback", payload),
};


// export const leavesAPI = {
//   getTypes: () => api.get("/leaves/types"),
//   getType: (id) => api.get(`/leaves/types/${id}`),
//   updateType: (id, data) => api.put(`/leaves/types/${id}`, data),

//   apply: (payload) => api.post("/leaves/apply", payload),
//   myLeaves: () => api.get("/leaves/my"),
//   allLeaves: (params) => api.get("/leaves/all", { params }),
//   getLeave: (id) => api.get(`/leaves/${id}`),
//   approve: (id, data = {}) => api.post(`/leaves/${id}/approve`, data),
//   reject: (id, data = {}) => api.post(`/leaves/${id}/reject`, data),
//   cancel: (id) => api.post(`/leaves/${id}/cancel`),

//   myBalance: () => api.get("/leaves/balance/my"),
//   allBalances: () => api.get("/leaves/balance/all"),
// };

export const leavesAPI = {
  // Leave types / rules
  getTypes:   ()         => api.get("/leaves/types"),
  getType:    (id)       => api.get(`/leaves/types/${id}`),
  updateType: (id, data) => api.put(`/leaves/types/${id}`, data),

  // Applications
  apply:     (payload)       => api.post("/leaves/apply", payload),
  myLeaves:  ()              => api.get("/leaves/my"),
  allLeaves: (params = {})   => api.get("/leaves/all", { params }),
  getLeave:  (id)            => api.get(`/leaves/${id}`),
  approve:   (id, data = {}) => api.post(`/leaves/${id}/approve`, data),
  reject:    (id, data = {}) => api.post(`/leaves/${id}/reject`, data),
  cancel:    (id)            => api.post(`/leaves/${id}/cancel`),

  // Balances
  myBalance:   () => api.get("/leaves/balance/my"),
  allBalances: () => api.get("/leaves/balance/all"),
};

export const holidaysAPI = {
  getAll: (params) => api.get("/holidays", { params }),
  getById: (id) => api.get(`/holidays/${id}`),
  create: (data) => api.post("/holidays", data),
  update: (id, data) => api.put(`/holidays/${id}`, data),
  remove: (id) => api.delete(`/holidays/${id}`),
  removeByName: (name) => api.delete(`/holidays/by-name/${encodeURIComponent(name)}`),
};


export const teamsAPI = {
  getAll: () => api.get("/teams"),
  getById: (id) => api.get(`/teams/${id}`),
  create: (data) => api.post("/teams", data),
  update: (id, data) => api.put(`/teams/${id}`, data),
  remove: (id) => api.delete(`/teams/${id}`),
};


// ⬇⬇⬇ THIS WAS MISSING ⬇⬇⬇
export const clientsAPI = {
  getAll: () => api.get("/clients"),
  getById: (id) => api.get(`/clients/${id}`),
  create: (data) => api.post("/clients", data),
  update: (id, data) => api.put(`/clients/${id}`, data),
  remove: (id) => api.delete(`/clients/${id}`),
};

export const projectsAPI = {
  getAll: () => api.get("/projects"),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post("/projects", data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  remove: (id) => api.delete(`/projects/${id}`),
};


export const projectActivitiesAPI = {
  list: (projectId) => api.get(`/projects/${projectId}/activities`),
  create: (projectId, data) =>
    api.post(`/projects/${projectId}/activities`, data),
  members: (projectId) => api.get(`/projects/${projectId}/members`),
};

export const activitiesAPI = {
  listAll: (limit = 50) => api.get("/activities", { params: { limit } }),
  myProjects: () => api.get("/activities/my-projects"),
  postForProject: (projectId, data) =>
    api.post(`/projects/${projectId}/activities`, data),
};



// // Payroll management
// export const payrollAPI = {
//   listBatches: () => api.get("/payroll/batches"),
//   getBatch: (id) => api.get(`/payroll/batches/${id}`),
//   createBatch: (data) => api.post("/payroll/batches", data),
//   updateBatch: (id, data) => api.put(`/payroll/batches/${id}`, data),
//   deleteBatch: (id) => api.delete(`/payroll/batches/${id}`),

//   listAllowances: () => api.get("/payroll/allowances"),
//   createAllowance: (data) => api.post("/payroll/allowances", data),
//   updateAllowance: (id, data) => api.put(`/payroll/allowances/${id}`, data),
//   deleteAllowance: (id) => api.delete(`/payroll/allowances/${id}`),

//   listDeductions: () => api.get("/payroll/deductions"),
//   createDeduction: (data) => api.post("/payroll/deductions", data),
//   updateDeduction: (id, data) => api.put(`/payroll/deductions/${id}`, data),
//   deleteDeduction: (id) => api.delete(`/payroll/deductions/${id}`),

//   getSettings: () => api.get("/payroll/settings"),
//   updateSettings: (data) => api.put("/payroll/settings", data),
//   getPayslipSettings: () => api.get("/payroll/payslip-settings"),
//   updatePayslipSettings: (data) => api.put("/payroll/payslip-settings", data),

//   listRuns: () => api.get("/payroll/runs"),
//   getRun: (id) => api.get(`/payroll/runs/${id}`),
//   createRun: (data) => api.post("/payroll/runs", data),
//   completeRun: (id) => api.post(`/payroll/runs/${id}/complete`),
//   voidRun: (id) => api.post(`/payroll/runs/${id}/void`),
//   listRunPayslips: (id) => api.get(`/payroll/runs/${id}/payslips`),

//   listPayslips: (params) => api.get("/payroll/payslips", { params }),
//   getDashboard: () => api.get("/payroll/dashboard"),

//    // Salary Structure
//   getSalaryStructure: (userId) =>
//     api.get(
//       "/payroll/salary-structure",
//       userId ? { params: { user_id: userId } } : {}
//     ),

//   listForms: () => api.get("/payroll/forms"),
//   createForm: (data) => api.post("/payroll/forms", data),

//   listSettlements: () => api.get("/payroll/settlements"),
//   createSettlement: (data) => api.post("/payroll/settlements", data),

//   listActivities: (limit = 50) => api.get("/payroll/activities", { params: { limit } }),
// };
export const payrollAPI = {
  // Settings
  getSettings: () => api.get("/payroll/settings"),
  updateSettings: (data) => api.put("/payroll/settings", data),
  getPayslipSettings: () => api.get("/payroll/payslip-settings"),
  updatePayslipSettings: (data) => api.put("/payroll/payslip-settings", data),

  // Components
  listComponents: () => api.get("/payroll/components"),
  createComponent: (data) => api.post("/payroll/components", data),
  updateComponent: (id, data) => api.put(`/payroll/components/${id}`, data),
  deleteComponent: (id) => api.delete(`/payroll/components/${id}`),

  // Batches
  listBatches: () => api.get("/payroll/batches"),
  getBatch: (id) => api.get(`/payroll/batches/${id}`),
  createBatch: (data) => api.post("/payroll/batches", data),
  updateBatch: (id, data) => api.put(`/payroll/batches/${id}`, data),
  deleteBatch: (id) => api.delete(`/payroll/batches/${id}`),

  // Employee salary
  listEmployeeSalaries: (currentOnly = true) =>
    api.get("/payroll/employee-salaries", { params: { current_only: currentOnly } }),
  upsertEmployeeSalary: (data) => api.post("/payroll/employee-salaries", data),

  // Runs
  listRuns: () => api.get("/payroll/runs"),
  getRun: (id) => api.get(`/payroll/runs/${id}`),
  previewRun: (data) => api.post("/payroll/runs/preview", data),
  createRun: (data) => api.post("/payroll/runs", data),
  finalizeRun: (id) => api.post(`/payroll/runs/${id}/finalize`),
  voidRun: (id) => api.post(`/payroll/runs/${id}/void`),
  listRunPayslips: (id) => api.get(`/payroll/runs/${id}/payslips`),

  // Payslips
  listPayslips: (params = {}) => sharedGet("/payroll/payslips", params),
  listPfAccounts: () => api.get("/payroll/pf-accounts"),
  getMyPfAccount: () => api.get("/payroll/pf-accounts/me"),
  savePfAccount: (userId, data) => api.put(`/payroll/pf-accounts/${userId}`, data),
  previewPfAllocation: (data) => api.post("/payroll/pf-allocation/preview", data),
  listPfRules: () => api.get("/payroll/pf-rules"),
  createPfRule: (data) => api.post("/payroll/pf-rules", data),
  previewPfRule: (id, data) => api.post(`/payroll/pf-rules/${id}/preview`, data),
  listPfMemberships: () => api.get("/payroll/pf-memberships"),
  createPfMembership: (data) => api.post("/payroll/pf-memberships", data),
  listEpfoPayments: () => api.get("/payroll/epfo-payments"),
  createEpfoPayment: (data) => api.post("/payroll/epfo-payments", data),
  voidEpfoPayment: (id, data) => api.post(`/payroll/epfo-payments/${id}/void`, data),
  getPayslip: (id) => api.get(`/payroll/payslips/${id}`),
  markPaid: (id, reference) =>
    api.post(`/payroll/payslips/${id}/mark-paid`, null, { params: { reference } }),

  // Adjustments
  listAdjustments: () => api.get("/payroll/adjustments"),
  createAdjustment: (data) => api.post("/payroll/adjustments", data),
  cancelAdjustment: (id) => api.delete(`/payroll/adjustments/${id}`),

  // Dashboard
  getDashboard: () => api.get("/payroll/dashboard"),
  getActivities: (limit = 20) => api.get("/payroll/activities", { params: { limit } }),
};


export const eventsAPI = {
  getAll: () => api.get("/events"),
  create: (data) => api.post("/events", data),
  update: (id, data) => api.put(`/events/${id}`, data),
  remove: (id) => api.delete(`/events/${id}`),
};
export const bankAccountAPI = {
  get: () => api.get("/bank-account"),
  update: (data) => api.put("/bank-account", data),
  listAll: () => api.get("/bank-account/all"),
};


// ---------- NEW: Compensation ----------
export const compensationAPI = {
  get: (userId) => api.get(`/compensation/${userId}`),
  update: (userId, data) => api.put(`/compensation/${userId}`, data),
};

// ---------- NEW: IT Declarations ----------
export const itDeclarationsAPI = {
  stats: (userId) =>
    api.get("/it-declarations/stats", {
      params: userId ? { user_id: userId } : {},
    }),
  list: (params = {}) => api.get("/it-declarations", { params }),
  create: (data) => api.post("/it-declarations", data),
  requestReturn: (data) => api.post("/it-declarations/request", data),
};

// ---------- Users (for employee dropdowns) ----------
export const usersAPI = {
  list: async () => {
    const res = await api.get("/auth/all-users");
    // /auth/all-users wraps the payload as { data: [...] }; /users does not.
    const users = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
    return { ...res, data: users };
  },
  getById: (id) => api.get(`/users/${id}`),
};


// ---------- Chat ----------
// export const chatAPI = {
//   contacts: () => api.get("/chat/contacts"),
//   history: (otherUserId, params = {}) =>
//     api.get(`/chat/history/${otherUserId}`, { params }),
//   send: (formData) =>
//     api.post("/chat/send", formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),
//   markRead: (otherUserId) => api.post(`/chat/mark-read/${otherUserId}`),
//   unreadCount: () => api.get("/chat/unread-count"),
//   conversations: () => api.get("/chat/conversations"),
//   heartbeat: () => api.post("/chat/heartbeat"),
// };

export const chatAPI = {
  // existing
  contacts: () => api.get("/chat/contacts"),
  history: (otherUserId, params = {}) => api.get(`/chat/history/${otherUserId}`, { params }),
  send: (formData) =>
    api.post("/chat/send", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  markRead: (otherUserId) => api.post(`/chat/mark-read/${otherUserId}`),
  unreadCount: () => api.get("/chat/unread-count"),
  conversations: () => api.get("/chat/conversations"),
  heartbeat: () => api.post("/chat/heartbeat"),

  // ── groups ──
  createGroup: (data) => api.post("/chat/groups", data),
  listGroups: () => api.get("/chat/groups"),
  getGroup: (groupId) => api.get(`/chat/groups/${groupId}`),
  updateGroupMembers: (groupId, data) => api.patch(`/chat/groups/${groupId}/members`, data),
  deleteGroup: (groupId) => api.delete(`/chat/groups/${groupId}`),
  groupHistory: (groupId, params = {}) => api.get(`/chat/groups/${groupId}/history`, { params }),

  // ── call logs ──
  logCall: (data) => api.post("/chat/calls", data),
  listCalls: (params = {}) => api.get("/chat/calls", { params }),
};

export const aiAssistantAPI = {
  ask: (question, mode = "policy") => api.post("/ai/chat", { question, mode }),
  listDocuments: () => api.get("/ai/documents"),
  uploadDocument: (formData) => api.post("/ai/documents", formData),
  deleteDocument: (documentId) => api.delete(`/ai/documents/${documentId}`),
};

// ---------- Posts ----------
export const postsAPI = {
  list: (params = {}) => api.get("/posts", { params }),
  create: (formData) =>
    api.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  remove: (postId) => api.delete(`/posts/${postId}`),
  toggleLike: (postId) => api.post(`/posts/${postId}/like`),
  listComments: (postId) => api.get(`/posts/${postId}/comments`),
  addComment: (postId, content) =>
    api.post(`/posts/${postId}/comments`, { content }),
  removeComment: (postId, commentId) =>
    api.delete(`/posts/${postId}/comments/${commentId}`),
};
//Admin
// ---------- Company Information ----------
export const companyInfoAPI = {
  get: () => api.get("/company-info"),
  update: (data) => api.put("/company-info", data),
};


// ---------- Notifications ----------
export const notificationsAPI = {
  list: (params = {}) => sharedGet("/notifications", params),
  unreadCount: () => sharedGet("/notifications/unread-count"),
  stats: () => api.get("/notifications/stats"),
  markOneRead: (id) => api.post(`/notifications/${id}/read`),
  markAllRead: () => api.post("/notifications/read-all"),
  remove: (id) => api.delete(`/notifications/${id}`),
  clearRead: () => api.delete("/notifications/clear-read"),
  broadcast: (data) => api.post("/notifications/broadcast", data),
};

// ---------- Tickets ----------
export const ticketsAPI = {
  list: (params = {}) => api.get("/tickets", { params }),
  stats: () => sharedGet("/tickets/stats"),
  getById: (id) => api.get(`/tickets/${id}`),
  create: (data) => api.post("/tickets", data),
  update: (id, data) => api.patch(`/tickets/${id}`, data),
  messages: (id) => api.get(`/tickets/${id}/messages`),
  sendMessage: (id, content) =>
    api.post(`/tickets/${id}/messages`, { content }),
  markMessagesRead: (id) => api.post(`/tickets/${id}/messages/mark-read`),
};


// ── Roles API (needed by usePermissions) ────────────────────────
export const rolesAPI = {
  getCatalog: () => api.get("/roles/permissions/catalog"),
  list: () => api.get("/roles"),
  get: (id) => api.get(`/roles/${id}`),
  create: (data) => api.post("/roles", data),
  update: (id, data) => api.put(`/roles/${id}`, data),
  remove: (id) => api.delete(`/roles/${id}`),
};

// ---------- Hiring (HR) ----------
// export const hiringAPI = {
//   // Jobs
//   listJobs: (params = {}) => api.get("/hiring/jobs", { params }),
//   createJob: (data) => api.post("/hiring/jobs", data),
//   getJob: (id) => api.get(`/hiring/jobs/${id}`),
//   updateJob: (id, data) => api.patch(`/hiring/jobs/${id}`, data),
//   deleteJob: (id) => api.delete(`/hiring/jobs/${id}`),

//   // Applications
//   listApplications: (params = {}) => api.get("/hiring/applications", { params }),
//   createApplication: (data) => api.post("/hiring/applications", data),
//   updateStage: (id, data) => api.patch(`/hiring/applications/${id}/stage`, data),

//   // Interviews
//   listInterviews: (appId) => api.get(`/hiring/applications/${appId}/interviews`),
//   scheduleInterview: (appId, data) =>
//     api.post(`/hiring/applications/${appId}/interviews`, data),
//   submitFeedback: (interviewId, data) =>
//     api.post(`/hiring/interviews/${interviewId}/feedback`, data),

//   // Offers
//   listOffers: (appId) => api.get(`/hiring/applications/${appId}/offers`),
//   createOffer: (appId, data) =>
//     api.post(`/hiring/applications/${appId}/offers`, data),
//   sendOffer: (offerId) => api.post(`/hiring/offers/${offerId}/send`),

//   // Hire + Onboarding
//   hire: (appId) => api.post(`/hiring/applications/${appId}/hire`),
//   getOnboarding: (appId) => api.get(`/hiring/applications/${appId}/onboarding`),
//   updateOnboarding: (appId, data) =>
//     api.patch(`/hiring/applications/${appId}/onboarding`, data),

//   // Export
//   exportExcel: (jobId) =>
//     api.get(`/hiring/jobs/${jobId}/applications/export.xlsx`, {
//       responseType: "blob",
//     }),

//   // Stats
//   stats: () => api.get("/hiring/stats"),
// };



export const hiringAPI = {
  preboardingApplications: (params) => api.get("/hiring/preboarding/applications", { params }),
  preboardingInvite: (id) => api.post(`/hiring/applications/${id}/preboarding/invite`),
  preboardingDocuments: (id) => api.get(`/hiring/applications/${id}/preboarding`),
  preboardingFile: (id, docId) => api.get(`/hiring/applications/${id}/preboarding/${docId}/file`, { responseType: "blob" }),
  preboardingReview: (id, docId, data) => api.put(`/hiring/applications/${id}/preboarding/${docId}`, data),
  // Jobs
  listJobs: (params = {}) => api.get("/hiring/jobs", { params }),
  createJob: (data) => api.post("/hiring/jobs", data),
  getJob: (id) => api.get(`/hiring/jobs/${id}`),
  updateJob: (id, data) => api.patch(`/hiring/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/hiring/jobs/${id}`),

  // Applications
  listApplications: (params = {}) => api.get("/hiring/applications", { params }),
  createApplication: (data) => api.post("/hiring/applications", data),
  updateStage: (id, data) => api.patch(`/hiring/applications/${id}/stage`, data),

  // Interviews
  listInterviews: (appId) => api.get(`/hiring/applications/${appId}/interviews`),
  scheduleInterview: (appId, data) =>
    api.post(`/hiring/applications/${appId}/interviews`, data),
  submitFeedback: (interviewId, data) =>
    api.post(`/hiring/interviews/${interviewId}/feedback`, data),

  // Offers
  listOffers: (appId) => api.get(`/hiring/applications/${appId}/offers`),
  createOffer: (appId, data) =>
    api.post(`/hiring/applications/${appId}/offers`, data),
  sendOffer: (offerId) => api.post(`/hiring/offers/${offerId}/send`),

  // Hire + Onboarding
  hire: (appId) => api.post(`/hiring/applications/${appId}/hire`),
  getOnboarding: (appId) => api.get(`/hiring/applications/${appId}/onboarding`),
  updateOnboarding: (appId, data) =>
    api.patch(`/hiring/applications/${appId}/onboarding`, data),

  // Export
  exportExcel: (jobId) =>
    api.get(`/hiring/jobs/${jobId}/applications/export.xlsx`, {
      responseType: "blob",
    }),

  // Stats
  stats: () => api.get("/hiring/stats"),

  // ── NEW: manual email resends (bypass auto-mode toggle) ──
  sendAckEmail:        (appId)       => api.post(`/hiring/applications/${appId}/send-ack-email`),
  resendInterviewEmail:(interviewId) => api.post(`/hiring/interviews/${interviewId}/send-email`),
  resendOfferEmail:    (offerId)     => api.post(`/hiring/offers/${offerId}/send-email`),
};



// Append to src/services/api.jsx

// ---------- Payments (Razorpay) ----------
// export const paymentsAPI = {
//   createOrder: (planId) =>
//     api.post("/payments/create-order", null, { params: { plan_id: planId } }),
//   verify: (data) => api.post("/payments/verify", data),
// };



export const paymentsAPI = {
  preview:     (payload) => api.post("/payments/preview", payload),
  createOrder: (payload) => api.post("/payments/create-order", payload),
  verify:      (payload) => api.post("/payments/verify", payload),
  renew:       ()        => api.post("/payments/renew"),
  history:     ()        => api.get("/payments/history"),
  myServices:  (payload) => api.put("/payments/my-services", payload),
};

export const accountsAPI = {
  invoices: () => api.get("/accounts/invoices"),
  createInvoice: (data) => api.post("/accounts/invoices", data),
  expenses: () => api.get("/accounts/expenses"),
  createExpense: (data) => api.post("/accounts/expenses", data),
  payments: () => api.get("/accounts/payments"),
  createPayment: (data) => api.post("/accounts/payments", data),
};

export const billingAPI = {
  invoices:       ()          => api.get("/billing/invoices"),
  invoice:        (id)        => api.get(`/billing/invoices/${id}`),
  downloadInvoice: (id)       => api.get(`/billing/invoices/${id}/download`, { responseType: "blob" }),
  emailInvoice:    (id)       => api.post(`/billing/invoices/${id}/email`),
  subscription:   ()          => api.get("/billing/subscription"),
  mySubscription: ()          => api.get("/billing/subscription"),
  createOrder:    (invoiceId) => api.post("/billing/razorpay/order", { invoice_id: invoiceId }),
  verify:         (payload)   => api.post("/billing/razorpay/verify", payload),
};
// ---------- Automation (auto-mode toggle) ----------
export const automationAPI = {
  getSettings:    ()     => api.get("/automation/settings"),
  updateSettings: (data) => api.patch("/automation/settings", data),
  getN8nOnboarding: () => api.get("/automation/n8n/onboarding"),
  updateN8nOnboarding: (enabled) => api.put("/automation/n8n/onboarding", { enabled }),
};

// ---------- Careers (public — no auth) ----------
// export const careersAPI = {
//   listJobs: () => api.get("/careers/jobs"),
//   getJob: (slug) => api.get(`/careers/jobs/${slug}`),
//   apply: (slug, formData) =>
//     api.post(`/careers/jobs/${slug}/apply`, formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     }),
//   status: (token) => api.get(`/careers/status/${token}`),
//   acceptOffer: (token) => api.post(`/careers/offers/${token}/accept`),
//   declineOffer: (token) => api.post(`/careers/offers/${token}/decline`),
// };


// ---------- Careers (public — no auth) ----------
export const careersAPI = {
  // ✅ companySlug is now required for the list endpoint
  listJobs: (companySlug) =>
    api.get("/careers/jobs", { params: { company_slug: companySlug } }),

  // Job slug is globally unique, so no company needed
  getJob: (slug) => api.get(`/careers/jobs/${slug}`),

  // Job slug resolves the company internally
  apply: (slug, formData) =>
    api.post(`/careers/jobs/${slug}/apply`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  // Status token is globally unique
  status: (token) => api.get(`/careers/status/${token}`),
  acceptOffer: (token) => api.post(`/careers/offers/${token}/accept`),
  declineOffer: (token) => api.post(`/careers/offers/${token}/decline`),
};


// Append this to the bottom of src/services/api.jsx

// ─────────────────────────────────────────────────────────────────────────────
// export const platformAPI = {
//   getStats: () => api.get("/platform/stats"),
  
//   getCompanies: (params) => api.get("/platform/companies", { params }),
//   createCompany: (data) => api.post("/platform/companies", data),
//   getCompany: (id) => api.get(`/platform/companies/${id}`),
//   updateCompany: (id, data) => api.put(`/platform/companies/${id}`, data),

//   getPlans: () => api.get("/platform/plans"),
//   createPlan: (data) => api.post("/platform/plans", data),
//   updatePlan: (id, data) => api.put(`/platform/plans/${id}`, data),

//   assignSubscription: (companyId, data) => api.post(`/platform/companies/${companyId}/subscription`, data),
//   updateSubscription: (companyId, data) => api.put(`/platform/companies/${companyId}/subscription`, data),

//   getInvoices: (params) => api.get("/platform/invoices", { params }),
//   generateInvoice: (companyId) => api.post(`/platform/companies/${companyId}/invoices`),
//   recordPayment: (data) => api.post("/platform/payments", data),
//   getPayments: (params) => api.get("/platform/payments", { params }),
// };

// src/services/orgService.js
export const appreciationAPI = {
  people: () => api.get("/appreciation/people"),
  feed: (params) => api.get("/appreciation", { params }),
  current: () => api.get("/appreciation/current"),
  give: (data) => api.post("/appreciation", data),
  remove: (id) => api.delete(`/appreciation/${id}`),
};

export const supportAPI = {
  createTicket: (data) => api.post("/support/tickets", data),
  myTickets: (params) => api.get("/support/tickets", { params }),
  getTicket: (id) => api.get(`/support/tickets/${id}`),
  reply: (id, body) => api.post(`/support/tickets/${id}/messages`, { body }),
  adminTickets: (params) => api.get("/support/admin/tickets", { params }),
  adminSummary: () => api.get("/support/admin/summary"),
  adminUpdate: (id, data) => api.patch(`/support/admin/tickets/${id}`, data),
};

export const platformAPI = {
  getStats: () => api.get("/platform/stats"),
  getEnquiries: (params) => api.get("/platform/enquiries", { params }),

  getCompanies: (params) => api.get("/platform/companies", { params }),
  resetCompanyAdminPassword: (id, password) => api.post(`/platform/companies/${id}/owner/password`, { newPassword: password }),
  createCompany: (data) => api.post("/platform/companies", data),
  getCompany: (id) => api.get(`/platform/companies/${id}`),
  updateCompany: (id, data) => api.put(`/platform/companies/${id}`, data),

  // ✅ Owner
  getCompanyOwner: (id) => api.get(`/platform/companies/${id}/owner`),
  getPaymentDueCompanies: () => api.get("/platform/payment-due"),
  suspendCompany: (id) => api.post(`/platform/companies/${id}/suspend`),
  activateCompany: (id) => api.post(`/platform/companies/${id}/activate`),
  updateCompanyServices: (id, data) => api.put(`/platform/companies/${id}/services`, data),
  getCompanyModuleAccess: (id) => api.get(`/platform/companies/${id}/module-access`),
  reviewCompanyModuleAccess: (companyId, accessId, data) =>
    api.post(`/platform/companies/${companyId}/module-access/${accessId}/review`, data),
  getMyModuleAccess: () => api.get("/platform/my-module-access"),
  requestModuleAccess: (data) => api.post("/platform/my-module-access", data),

  // Plans
  getPlans: () => api.get("/platform/plans"),
  createPlan: (data) => api.post("/platform/plans", data),
  updatePlan: (id, data) => api.put(`/platform/plans/${id}`, data),

  // Subscription (cancel only — no assign)
  cancelSubscription: (companyId) =>
    api.put(`/platform/companies/${companyId}/subscription`, {
      cancel_at_period_end: true,
    }),
  getMySubscription: () => api.get("/platform/my-subscription"),
  getMyOffers: () => sharedGet("/platform/my-offers"),
  respondToOffer: (offerId, status) =>
    api.post(`/platform/my-offers/${offerId}/response`, { status }),
  getOffers: () => api.get("/platform/offers"),
  getOfferResponses: (id) => api.get(`/platform/offers/${id}/responses`),
  createOffer: (data) => api.post("/platform/offers", data),
  updateOffer: (id, data) => api.patch(`/platform/offers/${id}`, data),
  getSocialOverview: () => api.get("/platform/social/overview"),
  createSocialPost: (data) => api.post("/platform/social/posts", data),
  updateSocialPost: (id, data) => api.patch(`/platform/social/posts/${id}`, data),
  deleteSocialPost: (id) => api.delete(`/platform/social/posts/${id}`),
  publishSocialPost: (id) => api.post(`/platform/social/posts/${id}/publish`),
  updateSocialSettings: (data) => api.put("/platform/social/settings", data),
  generateSocialCopy: () => api.post("/platform/social/generate"),
  runSocialAutoPromotion: () => api.post("/platform/social/auto-run"),
  verifyLinkedIn: () => api.post("/platform/social/linkedin/verify"),
  probeSocialWebhook: () => api.post("/platform/social/n8n/probe"),
  uploadSocialMedia: (file) => {
    const data = new FormData();
    data.append("file", file);
    return api.post("/platform/social/media", data);
  },

  // Invoices / payments
  getInvoices: (params) => api.get("/platform/invoices", { params }),
  generateInvoice: (companyId) =>
    api.post(`/platform/companies/${companyId}/invoices`),
  previewBilling: (companyId, data) =>
    api.post(`/platform/companies/${companyId}/billing-preview`, data),
  recordPayment: (data) => api.post("/platform/payments", data),
  getPayments: (params) => api.get("/platform/payments", { params }),
};


export const orgService = {
  getTree:   () => api.get("/org/tree").then(r => r.data),
  getFlat:   () => api.get("/org/employees").then(r => r.data),
  getCatalog: () => api.get("/org/catalog").then(r => r.data),

  listDepartments:  () => api.get("/org/departments").then(r => r.data),
  createDepartment: (data) => api.post("/org/departments", data).then(r => r.data),
  updateDepartment: (id, data) => api.put(`/org/departments/${id}`, data).then(r => r.data),
  deleteDepartment: (id) => api.delete(`/org/departments/${id}`),

  listTeams:   (deptId) => api.get("/org/teams", { params: { department_id: deptId } }).then(r => r.data),
  createTeam:  (data) => api.post("/org/teams", data).then(r => r.data),

  listDesignations:  () => api.get("/org/designations").then(r => r.data),
  createDesignation: (data) => api.post("/org/designations", data).then(r => r.data),

  listBranches:  () => api.get("/org/branches").then(r => r.data),
  createBranch:  (data) => api.post("/org/branches", data).then(r => r.data),

  assignEmployeeOrg: (userId, data) => api.put(`/org/employees/${userId}`, data).then(r => r.data),
};

// src/services/api.jsx (Append this to the bottom)

// ---------- Company Settings ----------
export const companySettingsAPI = {
  getInboxSetting: () => api.get("/company-settings/inbox"),
  updateInboxSetting: (enabled) => api.put("/company-settings/inbox", { enabled }),
  // Employee Types
  getTypes: () => api.get("/company-settings/types"),
  createType: (data) => api.post("/company-settings/types", data),
  toggleType: (id) => api.put(`/company-settings/types/${id}/toggle`),

  getActivityLogs: (params) =>
    api.get("/company-settings/activity-logs", { params }),

  // ID Card
  getIdCardSettings: () => api.get("/company-settings/id-card"),
  updateIdCardSettings: (data) =>
    api.put("/company-settings/id-card", data),

  // Shifts
  getShifts: () => api.get("/company-settings/shifts"),
  createShift: (data) => api.post("/company-settings/shifts", data),
  updateShift: (id, data) =>
    api.put(`/company-settings/shifts/${id}`, data),
  deleteShift: (id) =>
    api.delete(`/company-settings/shifts/${id}`),
  getMyShiftRules: () => api.get("/company-settings/my-shift-rules"),
  assignShift: (shiftId, data) =>
    api.post(`/company-settings/shifts/${shiftId}/assign`, data),

  // Holiday Policies
  getHolidayPolicies: () =>
    api.get("/company-settings/holiday-policies"),
  createHolidayPolicy: (data) =>
    api.post("/company-settings/holiday-policies", data),
  updateHolidayPolicy: (id, data) =>
    api.put(`/company-settings/holiday-policies/${id}`, data),

  // Work Schedules
  getWorkSchedules: () =>
    api.get("/company-settings/work-schedules"),
  createWorkSchedule: (data) =>
    api.post("/company-settings/work-schedules", data),
  updateWorkSchedule: (id, data) =>
    api.put(`/company-settings/work-schedules/${id}`, data),
  deleteWorkSchedule: (id) =>
    api.delete(`/company-settings/work-schedules/${id}`),
  assignWorkSchedule: (id, data) =>
    api.post(`/company-settings/work-schedules/${id}/assign`, data),

  // Employee Work Schedule
  getMyWorkSchedule: () =>
    api.get("/company-settings/my-work-schedule"),

  // Company Logo
  getLogo: () => api.get("/company-settings/logo"),
  uploadLogo: (logo_url) =>
    api.post("/company-settings/logo", { logo_url }),

  // Work Locations
  getLocations: () =>
    api.get("/company-settings/locations"),

  createLocation: (data) =>
    api.post("/company-settings/locations", data),

  updateLocation: (id, data) =>
    api.put(`/company-settings/locations/${id}`, data),

  deleteLocation: (id) =>
    api.delete(`/company-settings/locations/${id}`),
};



export const timesheetService = {
  // full bundle (one call, on page load)
  getBundle: () => api.get(TIMESHEET_BASE).then((r) => r.data),
  seedDefaults: () => api.post(`${TIMESHEET_BASE}/seed-defaults`).then((r) => r.data),

  // notifications
  getNotifications: () => api.get(`${TIMESHEET_BASE}/notifications`).then((r) => r.data),
  updateNotifications: (data) =>
    api.put(`${TIMESHEET_BASE}/notifications`, data).then((r) => r.data),

  // department rules
  listDepartments: () => api.get(`${TIMESHEET_BASE}/departments`).then((r) => r.data),
  createDepartment: (data) =>
    api.post(`${TIMESHEET_BASE}/departments`, data).then((r) => r.data),
  updateDepartment: (id, data) =>
    api.put(`${TIMESHEET_BASE}/departments/${id}`, data).then((r) => r.data),
  toggleDepartment: (id) =>
    api.patch(`${TIMESHEET_BASE}/departments/${id}/toggle`).then((r) => r.data),
  deleteDepartment: (id) => api.delete(`${TIMESHEET_BASE}/departments/${id}`),

  // project rules
  listProjects: () => api.get(`${TIMESHEET_BASE}/projects`).then((r) => r.data),
  createProject: (data) =>
    api.post(`${TIMESHEET_BASE}/projects`, data).then((r) => r.data),
  updateProject: (id, data) =>
    api.put(`${TIMESHEET_BASE}/projects/${id}`, data).then((r) => r.data),
  toggleProject: (id) =>
    api.patch(`${TIMESHEET_BASE}/projects/${id}/toggle`).then((r) => r.data),
  deleteProject: (id) => api.delete(`${TIMESHEET_BASE}/projects/${id}`),

  // hour types
  listHourTypes: () => api.get(`${TIMESHEET_BASE}/hour-types`).then((r) => r.data),
  createHourType: (data) =>
    api.post(`${TIMESHEET_BASE}/hour-types`, data).then((r) => r.data),
  updateHourType: (id, data) =>
    api.put(`${TIMESHEET_BASE}/hour-types/${id}`, data).then((r) => r.data),
  toggleHourType: (id) =>
    api.patch(`${TIMESHEET_BASE}/hour-types/${id}/toggle`).then((r) => r.data),
  deleteHourType: (id) => api.delete(`${TIMESHEET_BASE}/hour-types/${id}`),

  // activities
  listActivities: (limit = 30) =>
    api.get(`${TIMESHEET_BASE}/activities`, { params: { limit } }).then((r) => r.data),
};


// ---------- To-Dos (company-scoped on the server) ----------
export const todosAPI = {
  list: (params = {}) => api.get("/todos", { params }),
  assignees: () => api.get("/todos/assignees"),
  create: (data) => api.post("/todos", data),
  update: (id, data) => api.patch(`/todos/${id}`, data),
  toggle: (id) => api.post(`/todos/${id}/toggle`),
  remove: (id) => api.delete(`/todos/${id}`),
  clearDone: () => api.delete("/todos/done/all"),
  reorder: (order) => api.post("/todos/reorder", order),
};

export const assetsAPI = {
  list: () => api.get("/assets"),
  create: (data) => api.post("/assets", data),
  update: (id, data) => api.put(`/assets/${id}`, data),
  remove: (id) => api.delete(`/assets/${id}`),
};

// src/services/api.jsx


// Only export things NOT already exported above.
// documentsAPI and educationAPI are already exported via `export const`.
export default api;
