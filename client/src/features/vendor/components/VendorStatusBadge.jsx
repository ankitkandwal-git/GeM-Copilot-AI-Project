const STYLES = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Blocked: "bg-slate-200 text-slate-700 ring-slate-300",
  Suspended: "bg-slate-200 text-slate-700 ring-slate-300",
  Active: "bg-blue-50 text-blue-700 ring-blue-200",
};

const VendorStatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
      STYLES[status] || STYLES.Pending
    }`}
  >
    {status || "Pending"}
  </span>
);

export default VendorStatusBadge;
