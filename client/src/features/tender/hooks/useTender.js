import { useQuery } from "@tanstack/react-query";
import { getTenderByIdAPI, getTendersAPI } from "../api/tender.api";

export const useTenders = () =>
  useQuery({
    queryKey: ["tenders"],
    queryFn: getTendersAPI,
  });

export const useTender = (id) =>
  useQuery({
    queryKey: ["tenders", String(id)],
    queryFn: () => getTenderByIdAPI(id),
    enabled: Boolean(id),
  });

export default useTender;
