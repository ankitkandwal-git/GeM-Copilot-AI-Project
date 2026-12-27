import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createTenderAPI } from "../api/tender.api";

export const useCreateTender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTenderAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenders"] });
      toast.success("Tender created successfully");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to create tender");
    },
  });
};

export default useCreateTender;
