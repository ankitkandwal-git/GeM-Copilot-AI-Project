const STATUS_STYLES = {
  Draft: "bg-slate-100 text-slate-700 ring-slate-300",
  Published: "bg-blue-50 text-blue-700 ring-blue-200",
  Closed: "bg-amber-50 text-amber-700 ring-amber-200",
  Awarded: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Cancelled: "bg-red-50 text-red-700 ring-red-200",
};

const TenderStatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
      STATUS_STYLES[status] || STATUS_STYLES.Draft
    }`}
  >
    {status || "Draft"}
  </span>
);

export default TenderStatusBadge;
