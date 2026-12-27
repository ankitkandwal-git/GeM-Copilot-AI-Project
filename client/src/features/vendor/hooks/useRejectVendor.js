import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { rejectVendorAPI } from "../api/vendor.api";

export const useRejectVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: rejectVendorAPI,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      queryClient.invalidateQueries({ queryKey: ["vendors", String(id)] });
      toast.success("Vendor rejected");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to reject vendor");
    },
  });
};

export default useRejectVendor;
