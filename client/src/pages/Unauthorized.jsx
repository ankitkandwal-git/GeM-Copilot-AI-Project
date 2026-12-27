import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import Button from "../components/common/Button";

const Unauthorized = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
      <ShieldAlert className="h-7 w-7" />
    </div>
    <h1 className="text-2xl font-bold text-slate-900">403 — Unauthorized</h1>
    <p className="mt-2 max-w-sm text-sm text-slate-500">
      You do not have permission to view this page with your current role.
    </p>
    <Link to="/dashboard" className="mt-6">
      <Button>Back to Dashboard</Button>
    </Link>
  </div>
);

export default Unauthorized;
