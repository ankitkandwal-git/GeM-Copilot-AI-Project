import TenderStatusBadge from "./TenderStatusBadge";
import TenderActions from "./TenderActions";

const formatCurrency = (val) =>
  `₹${Number(val || 0).toLocaleString("en-IN")}`;

const formatDate = (val) =>
  val ? new Date(val).toLocaleDateString("en-IN") : "—";

const TenderTable = ({ tenders = [], canManage = false, onDelete }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="w-full border-collapse text-left text-sm">
      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <tr>
          <th className="px-4 py-3">Tender ID</th>
          <th className="px-4 py-3">Title</th>
          <th className="px-4 py-3">Department</th>
          <th className="px-4 py-3">Budget</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3">Start Date</th>
          <th className="px-4 py-3">Closing Date</th>
          <th className="px-4 py-3">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {tenders.map((tender) => (
          <tr key={tender.id} className="transition hover:bg-slate-50">
            <td className="whitespace-nowrap px-4 py-3 font-semibold text-blue-700">
              {tender.tender_number}
            </td>
            <td className="max-w-[220px] truncate px-4 py-3 font-medium text-slate-900">
              {tender.title}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-slate-600">
              {tender.department}
            </td>
            <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-800">
              {formatCurrency(tender.estimated_value)}
            </td>
            <td className="whitespace-nowrap px-4 py-3">
              <TenderStatusBadge status={tender.status} />
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
              {formatDate(tender.bid_start_date)}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
              {formatDate(tender.bid_end_date)}
            </td>
            <td className="whitespace-nowrap px-4 py-3">
              <TenderActions
                tender={tender}
                canManage={canManage}
                onDelete={onDelete}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default TenderTable;
