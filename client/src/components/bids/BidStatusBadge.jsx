const STYLES = {
  Draft: "bg-slate-100 text-slate-700 ring-slate-300",
  Submitted: "bg-blue-50 text-blue-700 ring-blue-200",
  Shortlisted: "bg-amber-50 text-amber-700 ring-amber-200",
  Awarded: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Withdrawn: "bg-slate-200 text-slate-600 ring-slate-300",
};

const BidStatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
      STYLES[status] || STYLES.Draft
    }`}
  >
    {status || "Draft"}
  </span>
);

export default BidStatusBadge;
