import { Link } from "react-router-dom";
import { ServerCrash } from "lucide-react";
import Button from "../components/common/Button";

const ServerError = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
      <ServerCrash className="h-7 w-7" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900">500 — Server Error</h1>
    <p className="mt-2 max-w-sm text-sm text-slate-500">
      An unexpected error occurred on the server. Please try again shortly.
    </p>
    <Link to="/dashboard" className="mt-6">
      <Button>Back to Dashboard</Button>
    </Link>
  </div>
);

export default ServerError;
