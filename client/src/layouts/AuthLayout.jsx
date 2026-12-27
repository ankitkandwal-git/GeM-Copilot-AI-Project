import { Outlet } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const AuthLayout = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-slate-100 px-4 py-10">
    <div className="mb-6 flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <div>
        <h1 className="text-lg font-bold leading-tight text-slate-900">
          GeM Guardian AI
        </h1>
        <p className="text-xs font-medium text-slate-500">
          AI-Powered Bid Compliance Platform
        </p>
      </div>
    </div>
    <div className="w-full max-w-md">
      <Outlet />
    </div>
  </div>
);

export default AuthLayout;
