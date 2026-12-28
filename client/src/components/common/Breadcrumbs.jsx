import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const LABELS = {
  dashboard: "Dashboard",
  tenders: "Tenders",
  vendors: "Vendors",
  bids: "Bids",
  documents: "Documents",
  "ai-copilot": "AI Copilot",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
  new: "Create",
  edit: "Edit",
  me: "My Profile",
};

const Breadcrumbs = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center text-xs text-slate-500">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 font-medium transition hover:text-blue-700"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Home</span>
      </Link>
      {segments.map((seg, idx) => {
        const to = `/${segments.slice(0, idx + 1).join("/")}`;
        const isLast = idx === segments.length - 1;
        const label = LABELS[seg] || (/^\d+$/.test(seg) ? `#${seg}` : seg);

        return (
          <span key={to} className="inline-flex items-center">
            <ChevronRight className="mx-1.5 h-3.5 w-3.5 text-slate-300" />
            {isLast ? (
              <span className="font-semibold text-slate-900">{label}</span>
            ) : (
              <Link to={to} className="font-medium transition hover:text-blue-700">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
