import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "@/api/analytics.api";

export const analyticsKeys = {
  all: ["analytics"],
  dashboard: () => ["analytics", "dashboard"],
  insights: () => ["analytics", "insights"],
  versions: (params) => ["analytics", "versions", params],
  history: (params) => ["analytics", "history", params],
};

export function useDashboard() {
  return useQuery({
    queryKey: analyticsKeys.dashboard(),
    queryFn: analyticsApi.dashboard,
    staleTime: 20_000,
  });
}

export function useInsights() {
  return useQuery({
    queryKey: analyticsKeys.insights(),
    queryFn: analyticsApi.insights,
    staleTime: 20_000,
  });
}

export function useVersions(params = {}) {
  return useQuery({
    queryKey: analyticsKeys.versions(params),
    queryFn: () => analyticsApi.versions(params),
    staleTime: 20_000,
  });
}

export function useHistory(params = {}) {
  return useQuery({
    queryKey: analyticsKeys.history(params),
    queryFn: () => analyticsApi.history(params),
    staleTime: 15_000,
  });
}
