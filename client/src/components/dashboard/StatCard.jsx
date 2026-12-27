import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

const COLOR_MAP = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  indigo: "bg-indigo-50 text-indigo-700",
  slate: "bg-slate-100 text-slate-700",
  red: "bg-red-50 text-red-600",
};

const StatCard = ({ title, value, icon: Icon, color = "blue", trend = null }) => {
  const isPositive = trend ? !String(trend).startsWith("-") : true;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              COLOR_MAP[color] || COLOR_MAP.blue
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {trend && (
        <div
          className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${
            isPositive ? "text-emerald-600" : "text-red-600"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5" />
          )}
          <span>{trend}</span>
        </div>
      )}
    </motion.div>
  );
};

export default StatCard;
