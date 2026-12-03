import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";

export function useDashboard(companyId: number | null) {
  return useQuery({
    queryKey: ["dashboard", companyId],
    queryFn: ({ signal }) => {
      if (companyId === null) {
        throw new Error("Cannot fetch a dashboard without a company ID.");
      }
      return api.dashboard(companyId, { signal });
    },
    enabled: companyId !== null,
  });
}
