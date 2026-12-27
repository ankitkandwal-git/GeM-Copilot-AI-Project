import { Loader2 } from "lucide-react";

const Loader = ({ className = "h-6 w-6" }) => (
  <Loader2 className={`animate-spin text-blue-700 ${className}`} />
);

export default Loader;
