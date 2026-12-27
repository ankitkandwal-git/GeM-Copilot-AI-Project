const TenderFilters = ({
  statusFilter,
  onStatusChange,
  departmentFilter,
  onDepartmentChange,
  departments = [],
}) => (
  <div className="flex flex-wrap items-center gap-2">
    <select
      value={statusFilter}
      onChange={(e) => onStatusChange(e.target.value)}
      aria-label="Filter by status"
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
    >
      <option value="ALL">All Statuses</option>
      <option value="Draft">Draft</option>
      <option value="Published">Published</option>
      <option value="Closed">Closed</option>
      <option value="Awarded">Awarded</option>
      <option value="Cancelled">Cancelled</option>
    </select>

    <select
      value={departmentFilter}
      onChange={(e) => onDepartmentChange(e.target.value)}
      aria-label="Filter by department"
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
    >
      <option value="ALL">All Departments</option>
      {departments.map((dept) => (
        <option key={dept} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  </div>
);

export default TenderFilters;
