import { Bell } from "lucide-react";
import Card from "../common/Card";

const DEFAULT_NOTIFICATIONS = [
  { id: 1, title: "Bid deadline approaching for GEM-2026-00001", unread: true },
  { id: 2, title: "Vendor profile pending verification", unread: true },
  { id: 3, title: "System maintenance scheduled Sunday 11 PM", unread: false },
];

const NotificationPanel = ({ items = DEFAULT_NOTIFICATIONS }) => {
  const unreadCount = items.filter((n) => n.unread).length;

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-blue-700" />
          <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
        </div>
        {unreadCount > 0 && (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
            {unreadCount} new
          </span>
        )}
      </div>

      <ul className="mt-4 space-y-2.5">
        {items.map((n) => (
          <li
            key={n.id}
            className={`rounded-lg border p-3 text-xs font-medium ${
              n.unread
                ? "border-blue-100 bg-blue-50/60 text-slate-900"
                : "border-slate-100 bg-slate-50 text-slate-600"
            }`}
          >
            {n.title}
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default NotificationPanel;
