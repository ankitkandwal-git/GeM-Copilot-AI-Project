import { useQuery } from "@tanstack/react-query";
import { getVendorByIdAPI } from "../api/vendor.api";

export const useVendor = (id) =>
  useQuery({
    queryKey: ["vendors", String(id)],
    queryFn: () => getVendorByIdAPI(id),
    enabled: Boolean(id),
  });

export default useVendor;
