import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { resumesApi } from "@/api/resumes.api";

export const resumeKeys = {
  all: ["resumes"],
  list: () => ["resumes", "list"],
  detail: (resumeId, versionId) => ["resumes", "detail", resumeId, versionId || "latest"],
  diff: (resumeId, fromVersionId, toVersionId, mode) => [
    "resumes",
    "diff",
    resumeId,
    fromVersionId,
    toVersionId,
    mode,
  ],
  versionAnalyses: (versionId) => ["analyses", "version", versionId],
};

function invalidateResumeWorld(queryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: resumeKeys.all }),
    queryClient.invalidateQueries({ queryKey: ["analyses"] }),
    queryClient.invalidateQueries({ queryKey: ["analytics"] }),
    queryClient.invalidateQueries({ queryKey: ["history"] }),
  ]);
}

export function useResumes() {
  return useQuery({
    queryKey: resumeKeys.list(),
    queryFn: resumesApi.list,
    staleTime: 20_000,
  });
}

export function useResume(resumeId, versionId) {
  return useQuery({
    queryKey: resumeKeys.detail(resumeId, versionId),
    queryFn: () => resumesApi.get(resumeId, versionId),
    enabled: Boolean(resumeId),
    staleTime: 15_000,
  });
}

export function useUploadResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, title, onProgress }) =>
      resumesApi.upload(file, title, (event) => {
        if (event.total) {
          onProgress?.(Math.round((event.loaded / event.total) * 100));
        }
      }),
    onSuccess: () => invalidateResumeWorld(queryClient),
  });
}

export function useAnalyzeResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resumesApi.analyze,
    onSuccess: (data) => {
      queryClient.setQueryData(["analyses", "latest", data.analysis.versionId], data.analysis);
      return invalidateResumeWorld(queryClient);
    },
  });
}

export function useCreateVersion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ resumeId, ...payload }) => resumesApi.createVersion(resumeId, payload),
    onSuccess: () => invalidateResumeWorld(queryClient),
  });
}

export function useDeleteResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resumesApi.remove,
    onSuccess: () => invalidateResumeWorld(queryClient),
  });
}

export function useDiff(resumeId, { fromVersionId, toVersionId, mode = "words" }) {
  return useQuery({
    queryKey: resumeKeys.diff(resumeId, fromVersionId, toVersionId, mode),
    queryFn: () => resumesApi.diff(resumeId, { fromVersionId, toVersionId, mode }),
    enabled: Boolean(resumeId && fromVersionId && toVersionId),
    staleTime: 60_000,
  });
}

export function useVersionAnalyses(versionId) {
  return useQuery({
    queryKey: resumeKeys.versionAnalyses(versionId),
    queryFn: () => resumesApi.versionAnalyses(versionId),
    enabled: Boolean(versionId),
  });
}
