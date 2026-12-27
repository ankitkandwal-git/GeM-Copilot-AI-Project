import { Link } from "react-router-dom";
import VendorStatusBadge from "./VendorStatusBadge";

const VendorCard = ({ vendor }) => (
  <Link
    to={`/vendors/${vendor.id}`}
    className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
  >
    <div className="flex items-start justify-between gap-2">
      <span className="text-xs font-semibold text-blue-700">
        {vendor.vendor_code}
      </span>
      <VendorStatusBadge status={vendor.status} />
    </div>
    <h3 className="mt-2 text-sm font-bold text-slate-900">
      {vendor.company_name}
    </h3>
    <p className="mt-1 text-xs text-slate-500">{vendor.contact_person}</p>
    <p className="mt-3 font-mono text-xs text-slate-600">{vendor.gst_number}</p>
  </Link>
);

export default VendorCard;
