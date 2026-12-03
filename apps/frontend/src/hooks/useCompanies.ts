import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";

export function useCompanies() {
  return useQuery({
    queryKey: ["companies"],
    queryFn: ({ signal }) => api.companies({ signal }),
  });
}
