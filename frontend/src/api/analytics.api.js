import api from "./client";

export const analyticsApi = {
  dashboard: () => api.get("/analytics/dashboard").then((res) => res.data),
  insights: () => api.get("/analytics/insights").then((res) => res.data),
  versions: (params = {}) => api.get("/analytics/versions", { params }).then((res) => res.data),
  history: (params = {}) => api.get("/analytics/history", { params }).then((res) => res.data),
};
