const VendorFilters = ({ statusFilter, onStatusChange }) => (
  <select
    value={statusFilter}
    onChange={(e) => onStatusChange(e.target.value)}
    aria-label="Filter by status"
    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
  >
    <option value="ALL">All Statuses</option>
    <option value="Pending">Pending</option>
    <option value="Approved">Approved</option>
    <option value="Rejected">Rejected</option>
    <option value="Blocked">Blocked</option>
  </select>
);

export default VendorFilters;
