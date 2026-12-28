import { Search } from "lucide-react";

const BidFilters = ({ search, onSearchChange, statusFilter, onStatusChange }) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="relative flex-1 sm:max-w-xs">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by bid number or tender ID..."
        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
      />
    </div>

    <select
      value={statusFilter}
      onChange={(e) => onStatusChange(e.target.value)}
      aria-label="Filter bids by status"
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
    >
      <option value="ALL">All Statuses</option>
      <option value="Draft">Draft</option>
      <option value="Submitted">Submitted</option>
      <option value="Shortlisted">Shortlisted</option>
      <option value="Awarded">Awarded</option>
      <option value="Rejected">Rejected</option>
      <option value="Withdrawn">Withdrawn</option>
    </select>
  </div>
);

export default BidFilters;
