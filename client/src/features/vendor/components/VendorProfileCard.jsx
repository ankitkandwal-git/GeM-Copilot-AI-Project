import { Building2, Mail, MapPin, Phone } from "lucide-react";
import Card from "../../../components/common/Card";
import VendorStatusBadge from "./VendorStatusBadge";

const VendorProfileCard = ({ vendor }) => {
  if (!vendor) return null;

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {vendor.vendor_code}
            </p>
            <h2 className="text-lg font-bold text-slate-900">
              {vendor.company_name}
            </h2>
          </div>
        </div>
        <VendorStatusBadge status={vendor.status} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <p className="flex items-center gap-2 text-slate-600">
          <Mail className="h-4 w-4 text-slate-400" /> {vendor.email}
        </p>
        <p className="flex items-center gap-2 text-slate-600">
          <Phone className="h-4 w-4 text-slate-400" /> {vendor.phone}
        </p>
        <p className="flex items-center gap-2 text-slate-600 sm:col-span-2">
          <MapPin className="h-4 w-4 text-slate-400" /> {vendor.address},{" "}
          {vendor.city}, {vendor.state} - {vendor.pincode}
        </p>
        <p className="text-slate-600">
          <span className="font-semibold text-slate-800">GST:</span>{" "}
          {vendor.gst_number}
        </p>
        <p className="text-slate-600">
          <span className="font-semibold text-slate-800">PAN:</span>{" "}
          {vendor.pan_number}
        </p>
      </div>
    </Card>
  );
};

export default VendorProfileCard;
