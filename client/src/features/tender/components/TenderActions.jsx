import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const TenderActions = ({ tender, canManage = false, onDelete }) => (
  <div className="flex items-center gap-1.5">
    <Link
      to={`/tenders/${tender.id}`}
      title="View details"
      className="rounded-lg p-1.5 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700"
    >
      <Eye className="h-4 w-4" />
    </Link>
    {canManage && tender.status === "Draft" && (
      <Link
        to={`/tenders/${tender.id}/edit`}
        title="Edit tender"
        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700"
      >
        <Pencil className="h-4 w-4" />
      </Link>
    )}
    {canManage && (
      <button
        type="button"
        onClick={() => onDelete?.(tender)}
        title="Delete tender"
        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    )}
  </div>
);

export default TenderActions;
