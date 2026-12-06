import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: true,
  timeout: 120_000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";
    const isSessionProbe =
      url.includes("/auth/me") || url.includes("/auth/login") || url.includes("/auth/register");

    if (error.response?.status === 401 && !isSessionProbe) {
      window.dispatchEvent(new CustomEvent("roaster:unauthorized"));
    }

    return Promise.reject(error);
  },
);

export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const data = error?.response?.data;
  if (data?.errors?.length) {
    return data.errors.map((item) => item.message).join(" ");
  }
  return data?.message || error?.message || fallback;
}

export default api;
