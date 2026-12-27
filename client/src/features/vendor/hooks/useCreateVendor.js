import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createVendorAPI } from "../api/vendor.api";

export const useCreateVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVendorAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      toast.success("Vendor created successfully");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to create vendor");
    },
  });
};

export default useCreateVendor;
