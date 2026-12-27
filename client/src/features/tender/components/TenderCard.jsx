import { Link } from "react-router-dom";
import { Calendar, IndianRupee } from "lucide-react";
import TenderStatusBadge from "./TenderStatusBadge";

const TenderCard = ({ tender }) => (
  <Link
    to={`/tenders/${tender.id}`}
    className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
  >
    <div className="flex items-start justify-between gap-2">
      <span className="text-xs font-semibold text-blue-700">
        {tender.tender_number}
      </span>
      <TenderStatusBadge status={tender.status} />
    </div>
    <h3 className="mt-2 line-clamp-2 text-sm font-bold text-slate-900">
      {tender.title}
    </h3>
    <p className="mt-1 text-xs text-slate-500">{tender.department}</p>
    <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
      <span className="inline-flex items-center gap-1 font-semibold">
        <IndianRupee className="h-3.5 w-3.5" />
        {Number(tender.estimated_value).toLocaleString("en-IN")}
      </span>
      <span className="inline-flex items-center gap-1">
        <Calendar className="h-3.5 w-3.5" />
        {new Date(tender.bid_end_date).toLocaleDateString("en-IN")}
      </span>
    </div>
  </Link>
);

export default TenderCard;
