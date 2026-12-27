import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteTenderAPI } from "../api/tender.api";

export const useDeleteTender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTenderAPI,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["tenders"] });
      const previous = queryClient.getQueryData(["tenders"]);
      queryClient.setQueryData(["tenders"], (old) =>
        Array.isArray(old) ? old.filter((t) => t.id !== id) : old
      );
      return { previous };
    },
    onError: (err, _, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["tenders"], context.previous);
      }
      toast.error(err.response?.data?.message || "Failed to delete tender");
    },
    onSuccess: () => {
      toast.success("Tender deleted");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tenders"] });
    },
  });
};

export default useDeleteTender;
