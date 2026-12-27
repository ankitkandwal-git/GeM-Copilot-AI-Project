import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  closeTenderAPI,
  publishTenderAPI,
  updateTenderAPI,
} from "../api/tender.api";

export const useUpdateTender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTenderAPI,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["tenders"] });
      queryClient.invalidateQueries({
        queryKey: ["tenders", String(variables.id)],
      });
      toast.success("Tender updated successfully");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to update tender");
    },
  });
};

export const usePublishTender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: publishTenderAPI,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["tenders"] });
      queryClient.invalidateQueries({ queryKey: ["tenders", String(id)] });
      toast.success("Tender published");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to publish tender");
    },
  });
};

export const useCloseTender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: closeTenderAPI,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["tenders"] });
      queryClient.invalidateQueries({ queryKey: ["tenders", String(id)] });
      toast.success("Tender closed");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to close tender");
    },
  });
};

export default useUpdateTender;
