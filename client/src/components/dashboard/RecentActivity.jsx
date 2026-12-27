import { Clock } from "lucide-react";
import Card from "../common/Card";

const DEFAULT_ACTIVITIES = [
  { id: 1, title: "Tender GEM-2026-00001 published", time: "10 mins ago" },
  { id: 2, title: "Vendor Acme Tech Pvt Ltd approved", time: "1 hour ago" },
  { id: 3, title: "New bid submitted on IT Laptops tender", time: "3 hours ago" },
  { id: 4, title: "Compliance document uploaded for review", time: "Yesterday" },
];

const RecentActivity = ({ items = DEFAULT_ACTIVITIES }) => (
  <Card>
    <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
    <ol className="relative mt-4 space-y-4 border-l border-slate-200 pl-5">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 shadow-sm" />
          <p className="text-sm font-medium text-slate-800">{item.title}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
            <Clock className="h-3 w-3" />
            {item.time}
          </p>
        </li>
      ))}
    </ol>
  </Card>
);

export default RecentActivity;
