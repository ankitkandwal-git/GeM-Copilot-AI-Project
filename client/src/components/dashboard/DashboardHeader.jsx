import { motion } from "framer-motion";

const DashboardHeader = ({ title, subtitle, action = null }) => (
  <motion.div
    initial={{ opacity: 0, y: -6 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
  >
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        {title}
      </h1>
      {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
    </div>
    {action && <div className="flex items-center gap-2">{action}</div>}
  </motion.div>
);

export default DashboardHeader;
