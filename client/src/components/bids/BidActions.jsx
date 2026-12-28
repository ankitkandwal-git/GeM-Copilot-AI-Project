import { Link } from "react-router-dom";
import { Award, Check, Eye, Pencil, Send, Trash2, Undo2, X } from "lucide-react";

const BidActions = ({
  bid,
  role,
  onSubmit,
  onWithdraw,
  onShortlist,
  onReject,
  onAward,
  onDelete,
}) => {
  const isVendor = role === "Vendor";
  const isOfficer = role === "Procurement Officer";
  const isAdmin = role === "Admin";

  return (
    <div className="flex items-center gap-1">
      <Link
        to={`/bids/${bid.id}`}
        title="View details"
        className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
      >
        <Eye className="h-4 w-4" />
      </Link>

      {isVendor && bid.status === "Draft" && (
        <>
          <Link
            to={`/bids/${bid.id}/edit`}
            title="Edit draft"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-amber-50 hover:text-amber-700"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => onSubmit?.(bid)}
            title="Submit bid"
            className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </>
      )}

      {isVendor && bid.status === "Submitted" && (
        <button
          type="button"
          onClick={() => onWithdraw?.(bid)}
          title="Withdraw bid"
          className="rounded-lg p-1.5 text-amber-600 hover:bg-amber-50"
        >
          <Undo2 className="h-4 w-4" />
        </button>
      )}

      {isOfficer && bid.status === "Submitted" && (
        <>
          <button
            type="button"
            onClick={() => onShortlist?.(bid)}
            title="Shortlist"
            className="rounded-lg p-1.5 text-amber-600 hover:bg-amber-50"
          >
            <Check className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onReject?.(bid)}
            title="Reject"
            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      )}

      {isOfficer && bid.status === "Shortlisted" && (
        <button
          type="button"
          onClick={() => onAward?.(bid)}
          title="Award bid"
          className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
        >
          <Award className="h-4 w-4" />
        </button>
      )}

      {isAdmin && bid.status !== "Awarded" && (
        <button
          type="button"
          onClick={() => onDelete?.(bid)}
          title="Delete bid"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default BidActions;
