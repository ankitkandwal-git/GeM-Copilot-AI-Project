import { Search } from "lucide-react";

const DocumentFilters = ({
  tenderId,
  onTenderIdChange,
  search,
  onSearchChange,
  typeFilter,
  onTypeChange,
}) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
      <input
        type="number"
        min="1"
        value={tenderId}
        onChange={(e) => onTenderIdChange(e.target.value)}
        placeholder="Tender ID (e.g. 1)"
        aria-label="Filter by Tender ID"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 sm:w-40"
      />
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search filename..."
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>

    <select
      value={typeFilter}
      onChange={(e) => onTypeChange(e.target.value)}
      aria-label="Filter by file type"
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
    >
      <option value="ALL">All Types</option>
      <option value="pdf">PDF</option>
      <option value="doc">DOC</option>
      <option value="docx">DOCX</option>
    </select>
  </div>
);

export default DocumentFilters;
