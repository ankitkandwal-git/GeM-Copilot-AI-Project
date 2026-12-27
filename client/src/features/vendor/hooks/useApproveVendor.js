import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { approveVendorAPI } from "../api/vendor.api";

export const useApproveVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveVendorAPI,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      queryClient.invalidateQueries({ queryKey: ["vendors", String(id)] });
      toast.success("Vendor approved");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to approve vendor");
    },
  });
};

export default useApproveVendor;
