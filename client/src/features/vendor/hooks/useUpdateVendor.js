import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  blockVendorAPI,
  deleteVendorAPI,
  updateVendorAPI,
} from "../api/vendor.api";

export const useUpdateVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateVendorAPI,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      queryClient.invalidateQueries({
        queryKey: ["vendors", String(variables.id)],
      });
      toast.success("Vendor updated successfully");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to update vendor");
    },
  });
};

export const useBlockVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blockVendorAPI,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      queryClient.invalidateQueries({ queryKey: ["vendors", String(id)] });
      toast.success("Vendor blocked");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to block vendor");
    },
  });
};

export const useDeleteVendor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendors"] });
      toast.success("Vendor deleted");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to delete vendor");
    },
  });
};

export default useUpdateVendor;
