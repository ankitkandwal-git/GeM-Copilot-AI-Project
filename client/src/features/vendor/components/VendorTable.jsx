import VendorStatusBadge from "./VendorStatusBadge";
import VendorActions from "./VendorActions";

const VendorTable = ({
  vendors = [],
  canReview = false,
  canEdit = false,
  canDelete = false,
  onApprove,
  onReject,
  onDelete,
}) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="w-full border-collapse text-left text-sm">
      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <tr>
          <th className="px-4 py-3">Vendor ID</th>
          <th className="px-4 py-3">Company</th>
          <th className="px-4 py-3">Contact</th>
          <th className="px-4 py-3">Email</th>
          <th className="px-4 py-3">GST</th>
          <th className="px-4 py-3">Status</th>
          <th className="px-4 py-3">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {vendors.map((vendor) => (
          <tr key={vendor.id} className="transition hover:bg-slate-50">
            <td className="whitespace-nowrap px-4 py-3 font-semibold text-blue-700">
              {vendor.vendor_code}
            </td>
            <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
              {vendor.company_name}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-slate-600">
              {vendor.contact_person}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-slate-600">
              {vendor.email}
            </td>
            <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-700">
              {vendor.gst_number}
            </td>
            <td className="whitespace-nowrap px-4 py-3">
              <VendorStatusBadge status={vendor.status} />
            </td>
            <td className="whitespace-nowrap px-4 py-3">
              <VendorActions
                vendor={vendor}
                canReview={canReview}
                canEdit={canEdit}
                canDelete={canDelete}
                onApprove={onApprove}
                onReject={onReject}
                onDelete={onDelete}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default VendorTable;
