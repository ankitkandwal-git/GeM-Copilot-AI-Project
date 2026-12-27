import { Link } from "react-router-dom";
import { Check, Eye, Pencil, Trash2, X } from "lucide-react";

const VendorActions = ({
  vendor,
  canReview = false,
  canEdit = false,
  canDelete = false,
  onApprove,
  onReject,
  onDelete,
}) => (
  <div className="flex items-center gap-1">
    <Link
      to={`/vendors/${vendor.id}`}
      title="View"
      className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
    >
      <Eye className="h-4 w-4" />
    </Link>
    {canEdit && (
      <Link
        to={`/vendors/${vendor.id}/edit`}
        title="Edit"
        className="rounded-lg p-1.5 text-slate-500 hover:bg-amber-50 hover:text-amber-700"
      >
        <Pencil className="h-4 w-4" />
      </Link>
    )}
    {canReview && vendor.status === "Pending" && (
      <>
        <button
          type="button"
          onClick={() => onApprove?.(vendor)}
          title="Approve"
          className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
        >
          <Check className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onReject?.(vendor)}
          title="Reject"
          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
        >
          <X className="h-4 w-4" />
        </button>
      </>
    )}
    {canDelete && (
      <button
        type="button"
        onClick={() => onDelete?.(vendor)}
        title="Delete"
        className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    )}
  </div>
);

export default VendorActions;
