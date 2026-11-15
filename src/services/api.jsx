import axios from "axios";

// const API_URL = "http://localhost:8000/api/v1";
//const API_URL = "https://www.api.hrms.spydtech.com";
const API_URL = "https://api.hrms.spydtech.com/api/v1";
export const WS_CHAT_URL = API_URL.replace(/^http/, "ws") + "/chat";

// Do NOT set a default Content-Type. Axios picks the right one automatically:
// - JSON object → application/json
// - FormData → multipart/form-data
const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") || localStorage.getItem("employeeJwt");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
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
  getProfile: () => api.get("/auth/profile"),
  getAllUsers: () => api.get("/auth/all-users"),
  updateProfile: (userData) => api.put("/auth/profile", userData),
  changePassword: (passwordData) =>
    api.post("/auth/change-password", passwordData),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (data) => api.post("/auth/reset-password", data),
  logout: () => api.post("/auth/logout"),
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
  getAll: () => api.get("/employee/getAllEmployee"),
  register: (employeeData) => api.post("/employee/register", employeeData),
  update: (employeeId, employeeData) =>
    api.put(`/employee/update/${employeeId}`, employeeData),
  delete: (employeeId) => api.delete(`/employee/delete/${employeeId}`),
  getById: (employeeId) => api.get(`/employee/${employeeId}`),
  updatePassword: (email, data) => api.put(`/employee/password/${email}`, data),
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
};

export const attendanceAPI = {
  getAll: () => api.get("/attendance"),
  create: (payload) => api.post("/attendance", payload),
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



// Payroll management
export const payrollAPI = {
  listBatches: () => api.get("/payroll/batches"),
  getBatch: (id) => api.get(`/payroll/batches/${id}`),
  createBatch: (data) => api.post("/payroll/batches", data),
  updateBatch: (id, data) => api.put(`/payroll/batches/${id}`, data),
  deleteBatch: (id) => api.delete(`/payroll/batches/${id}`),

  listAllowances: () => api.get("/payroll/allowances"),
  createAllowance: (data) => api.post("/payroll/allowances", data),
  updateAllowance: (id, data) => api.put(`/payroll/allowances/${id}`, data),
  deleteAllowance: (id) => api.delete(`/payroll/allowances/${id}`),

  listDeductions: () => api.get("/payroll/deductions"),
  createDeduction: (data) => api.post("/payroll/deductions", data),
  updateDeduction: (id, data) => api.put(`/payroll/deductions/${id}`, data),
  deleteDeduction: (id) => api.delete(`/payroll/deductions/${id}`),

  getSettings: () => api.get("/payroll/settings"),
  updateSettings: (data) => api.put("/payroll/settings", data),
  getPayslipSettings: () => api.get("/payroll/payslip-settings"),
  updatePayslipSettings: (data) => api.put("/payroll/payslip-settings", data),

  listRuns: () => api.get("/payroll/runs"),
  getRun: (id) => api.get(`/payroll/runs/${id}`),
  createRun: (data) => api.post("/payroll/runs", data),
  completeRun: (id) => api.post(`/payroll/runs/${id}/complete`),
  voidRun: (id) => api.post(`/payroll/runs/${id}/void`),
  listRunPayslips: (id) => api.get(`/payroll/runs/${id}/payslips`),

  listPayslips: (params) => api.get("/payroll/payslips", { params }),
  getDashboard: () => api.get("/payroll/dashboard"),

   // Salary Structure
  getSalaryStructure: (userId) =>
    api.get(
      "/payroll/salary-structure",
      userId ? { params: { user_id: userId } } : {}
    ),

  listForms: () => api.get("/payroll/forms"),
  createForm: (data) => api.post("/payroll/forms", data),

  listSettlements: () => api.get("/payroll/settlements"),
  createSettlement: (data) => api.post("/payroll/settlements", data),

  listActivities: (limit = 50) => api.get("/payroll/activities", { params: { limit } }),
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
export const chatAPI = {
  contacts: () => api.get("/chat/contacts"),
  history: (otherUserId, params = {}) =>
    api.get(`/chat/history/${otherUserId}`, { params }),
  send: (formData) =>
    api.post("/chat/send", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  markRead: (otherUserId) => api.post(`/chat/mark-read/${otherUserId}`),
  unreadCount: () => api.get("/chat/unread-count"),
  conversations: () => api.get("/chat/conversations"),
  heartbeat: () => api.post("/chat/heartbeat"),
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
  list: (params = {}) => api.get("/notifications", { params }),
  unreadCount: () => api.get("/notifications/unread-count"),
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
  stats: () => api.get("/tickets/stats"),
  getById: (id) => api.get(`/tickets/${id}`),
  create: (data) => api.post("/tickets", data),
  update: (id, data) => api.patch(`/tickets/${id}`, data),
  messages: (id) => api.get(`/tickets/${id}/messages`),
  sendMessage: (id, content) =>
    api.post(`/tickets/${id}/messages`, { content }),
  markMessagesRead: (id) => api.post(`/tickets/${id}/messages/mark-read`),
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

// ---------- Automation (auto-mode toggle) ----------
export const automationAPI = {
  getSettings:    ()     => api.get("/automation/settings"),
  updateSettings: (data) => api.patch("/automation/settings", data),
};

// ---------- Careers (public — no auth) ----------
export const careersAPI = {
  listJobs: () => api.get("/careers/jobs"),
  getJob: (slug) => api.get(`/careers/jobs/${slug}`),
  apply: (slug, formData) =>
    api.post(`/careers/jobs/${slug}/apply`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  status: (token) => api.get(`/careers/status/${token}`),
  acceptOffer: (token) => api.post(`/careers/offers/${token}/accept`),
  declineOffer: (token) => api.post(`/careers/offers/${token}/decline`),
};


// Only export things NOT already exported above.
// documentsAPI and educationAPI are already exported via `export const`.
export default api;