import { useQuery } from "@tanstack/react-query";
import { getVendorsAPI } from "../api/vendor.api";

export const useVendors = () =>
  useQuery({
    queryKey: ["vendors"],
    queryFn: getVendorsAPI,
  });

export default useVendors;
