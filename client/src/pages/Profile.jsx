import { useSelector } from "react-redux";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import Card from "../components/common/Card";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">User Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          View your account details and role permissions
        </p>
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-indigo-600 text-2xl font-bold text-white shadow-sm">
            {(user?.full_name || "U").slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {user?.full_name || "User"}
            </h2>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {user?.role_name || "Member"}
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Mail className="h-3.5 w-3.5" /> Email
            </p>
            <p className="mt-1 font-semibold text-slate-900">
              {user?.email || "—"}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Phone className="h-3.5 w-3.5" /> Phone
            </p>
            <p className="mt-1 font-semibold text-slate-900">
              {user?.phone || "Not provided"}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
