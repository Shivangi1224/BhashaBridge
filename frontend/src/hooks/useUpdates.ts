import { useQuery } from "@tanstack/react-query";
import { getUpdates, type ListUpdatesParams } from "../services/updateService";

export function useUpdates(params: ListUpdatesParams = {}) {
  return useQuery({
    queryKey: ["updates", params.page ?? 1, params.pageSize ?? 10],
    queryFn: () => getUpdates(params),
  });
}
