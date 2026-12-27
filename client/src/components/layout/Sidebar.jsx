import { NavLink } from "react-router-dom";
import {
  Bell,
  Bot,
  Building2,
  FileSpreadsheet,
  FileText,
  Gavel,
  LayoutDashboard,
  Settings,
  X,
} from "lucide-react";

const MENU_ITEMS = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Tenders", to: "/tenders", icon: FileSpreadsheet },
  { label: "Vendors", to: "/vendors", icon: Building2 },
  { label: "Bids", to: "/bids", icon: Gavel },
  { label: "Documents", to: "/documents", icon: FileText },
  { label: "AI Copilot", to: "/ai-copilot", icon: Bot },
  { label: "Notifications", to: "/notifications", icon: Bell },
  { label: "Settings", to: "/settings", icon: Settings },
];

const SidebarNav = ({ onNavigate }) => (
  <nav className="space-y-1 p-3" aria-label="Sidebar navigation">
    {MENU_ITEMS.map((item) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.label}
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`
          }
        >
          <Icon className="h-4 w-4 shrink-0" />
          <span>{item.label}</span>
        </NavLink>
      );
    })}
  </nav>
);

const Sidebar = ({ mobileOpen, onCloseMobile }) => (
  <>
    <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white lg:block">
      <SidebarNav />
    </aside>

    {mobileOpen && (
      <div className="fixed inset-0 z-40 flex lg:hidden">
        <div
          className="fixed inset-0 bg-slate-900/40"
          onClick={onCloseMobile}
        />
        <aside className="relative z-10 w-64 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <span className="text-sm font-bold text-slate-900">Menu</span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <SidebarNav onNavigate={onCloseMobile} />
        </aside>
      </div>
    )}
  </>
);

export default Sidebar;
