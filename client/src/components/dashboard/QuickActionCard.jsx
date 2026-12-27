import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const QuickActionCard = ({ title, description, icon: Icon, to = "#" }) => (
  <Link
    to={to}
    className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
  >
    <div className="flex items-center gap-3.5">
      {Icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        {description && (
          <p className="text-xs text-slate-500">{description}</p>
        )}
      </div>
    </div>
    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" />
  </Link>
);

export default QuickActionCard;
