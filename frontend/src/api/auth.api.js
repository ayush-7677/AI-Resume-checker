import api from "./client";

export const authApi = {
  register: (payload) => api.post("/auth/register", payload).then((res) => res.data),
  login: (payload) => api.post("/auth/login", payload).then((res) => res.data),
  logout: () => api.post("/auth/logout").then((res) => res.data),
  me: () => api.get("/auth/me").then((res) => res.data),
  updateProfile: (payload) => api.patch("/auth/profile", payload).then((res) => res.data),
  updatePassword: (payload) => api.patch("/auth/password", payload).then((res) => res.data),
};
