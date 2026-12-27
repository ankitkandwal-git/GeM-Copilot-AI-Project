import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Ban, Check, Pencil, X } from "lucide-react";
import { useVendor } from "../hooks/useVendor";
import { useApproveVendor } from "../hooks/useApproveVendor";
import { useRejectVendor } from "../hooks/useRejectVendor";
import { useBlockVendor } from "../hooks/useUpdateVendor";
import VendorProfileCard from "../components/VendorProfileCard";
import Button from "../../../components/common/Button";
import Loader from "../../../components/common/Loader";
import EmptyState from "../../../components/common/EmptyState";

const VendorDetails = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);
  const role = user?.role_name;
  const canReview = ["Admin", "Procurement Officer"].includes(role);
  const isAdmin = role === "Admin";

  const { data: vendor, isLoading, isError } = useVendor(id);
  const approveMutation = useApproveVendor();
  const rejectMutation = useRejectVendor();
  const blockMutation = useBlockVendor();

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (isError || !vendor) {
    return (
      <EmptyState
        title="Vendor not found"
        description="The vendor profile does not exist or you do not have access."
        action={
          <Link to="/vendors">
            <Button>Back to Vendors</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/vendors"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Vendors
        </Link>

        <div className="flex flex-wrap gap-2">
          {(isAdmin || vendor.created_by === user?.id) && (
            <Link to={`/vendors/${vendor.id}/edit`}>
              <Button variant="secondary">
                <Pencil className="h-4 w-4" /> Edit
              </Button>
            </Link>
          )}
          {canReview && vendor.status === "Pending" && (
            <>
              <Button
                loading={approveMutation.isPending}
                onClick={() => approveMutation.mutate(vendor.id)}
              >
                <Check className="h-4 w-4" /> Approve
              </Button>
              <Button
                variant="danger"
                loading={rejectMutation.isPending}
                onClick={() => rejectMutation.mutate(vendor.id)}
              >
                <X className="h-4 w-4" /> Reject
              </Button>
            </>
          )}
          {isAdmin && vendor.status !== "Blocked" && (
            <Button
              variant="secondary"
              loading={blockMutation.isPending}
              onClick={() => blockMutation.mutate(vendor.id)}
            >
              <Ban className="h-4 w-4" /> Block
            </Button>
          )}
        </div>
      </div>

      <VendorProfileCard vendor={vendor} />
    </div>
  );
};

export default VendorDetails;
