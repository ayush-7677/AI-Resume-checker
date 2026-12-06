import api from "./client";

export const resumesApi = {
  list: () => api.get("/resumes").then((res) => res.data),
  get: (resumeId, versionId) =>
    api
      .get(`/resumes/${resumeId}`, { params: versionId ? { versionId } : undefined })
      .then((res) => res.data),
  upload: (file, title, onUploadProgress) => {
    const form = new FormData();
    form.append("file", file);
    if (title) form.append("title", title);
    return api
      .post("/resumes/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress,
      })
      .then((res) => res.data);
  },
  remove: (resumeId) => api.delete(`/resumes/${resumeId}`).then((res) => res.data),
  createVersion: (resumeId, payload) =>
    api.post(`/resumes/${resumeId}/versions`, payload).then((res) => res.data),
  diff: (resumeId, { fromVersionId, toVersionId, mode }) =>
    api
      .get(`/resumes/${resumeId}/diff`, {
        params: { fromVersionId, toVersionId, mode },
      })
      .then((res) => res.data),
  analyze: (payload) => api.post("/analyses", payload).then((res) => res.data),
  versionAnalyses: (versionId) =>
    api.get(`/analyses/version/${versionId}`).then((res) => res.data),
};
