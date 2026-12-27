import { motion } from "framer-motion";
import { Calendar, ShieldCheck } from "lucide-react";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const WelcomeBanner = ({ user }) => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-800 via-blue-700 to-indigo-700 p-6 text-white shadow-md"
    >
      <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
            {getGreeting()}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            {user?.full_name || "User"}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-blue-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              {user?.role_name || "Member"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {today}
            </span>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-12 right-24 h-32 w-32 rounded-full bg-white/5" />
    </motion.div>
  );
};

export default WelcomeBanner;
