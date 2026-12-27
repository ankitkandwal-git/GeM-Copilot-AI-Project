import { Mail, ShieldCheck } from "lucide-react";
import Card from "../common/Card";

const ProfileCard = ({ user }) => (
  <Card>
    <div className="flex items-center gap-3.5">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-lg font-bold text-white">
        {(user?.full_name || "U").slice(0, 1).toUpperCase()}
      </div>
      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-slate-900">
          {user?.full_name || "User"}
        </h3>
        <p className="flex items-center gap-1 truncate text-xs text-slate-500">
          <Mail className="h-3 w-3 shrink-0" />
          {user?.email || "—"}
        </p>
      </div>
    </div>

    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
      <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
        <ShieldCheck className="h-3.5 w-3.5" />
        {user?.role_name || "Member"}
      </span>
      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
        Active
      </span>
    </div>
  </Card>
);

export default ProfileCard;
