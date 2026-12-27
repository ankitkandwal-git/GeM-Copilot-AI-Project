import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { useVendors } from "../hooks/useVendors";
import { useApproveVendor } from "../hooks/useApproveVendor";
import { useRejectVendor } from "../hooks/useRejectVendor";
import { useDeleteVendor } from "../hooks/useUpdateVendor";
import VendorSearch from "../components/VendorSearch";
import VendorFilters from "../components/VendorFilters";
import VendorTable from "../components/VendorTable";
import ApproveVendorModal from "../components/ApproveVendorModal";
import RejectVendorModal from "../components/RejectVendorModal";
import Button from "../../../components/common/Button";
import EmptyState from "../../../components/common/EmptyState";
import Loader from "../../../components/common/Loader";

const VendorList = () => {
  const user = useSelector((state) => state.auth.user);
  const role = user?.role_name;
  const canCreate = ["Admin", "Vendor"].includes(role);
  const canReview = ["Admin", "Procurement Officer"].includes(role);
  const canEdit = ["Admin", "Vendor"].includes(role);
  const canDelete = role === "Admin";

  const { data: vendors = [], isLoading, isError } = useVendors();
  const approveMutation = useApproveVendor();
  const rejectMutation = useRejectVendor();
  const deleteMutation = useDeleteVendor();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [toApprove, setToApprove] = useState(null);
  const [toReject, setToReject] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vendors.filter((v) => {
      const matchesSearch =
        !q ||
        v.company_name?.toLowerCase().includes(q) ||
        v.gst_number?.toLowerCase().includes(q) ||
        v.email?.toLowerCase().includes(q) ||
        v.vendor_code?.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "ALL" || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [vendors, search, statusFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Manage vendor registrations, GST verification, and approvals
          </p>
        </div>
        {canCreate && (
          <Link to="/vendors/new">
            <Button>
              <PlusCircle className="h-4 w-4" />
              Register Vendor
            </Button>
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <VendorSearch value={search} onChange={setSearch} />
        <VendorFilters statusFilter={statusFilter} onStatusChange={setStatusFilter} />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader className="h-8 w-8" />
        </div>
      ) : isError ? (
        <EmptyState
          title="Failed to load vendors"
          description="Please check your backend connection and try again."
        />
      ) : !filtered.length ? (
        <EmptyState
          title="No vendors found"
          description="Try adjusting your search or register a new vendor."
        />
      ) : (
        <VendorTable
          vendors={filtered}
          canReview={canReview}
          canEdit={canEdit}
          canDelete={canDelete}
          onApprove={setToApprove}
          onReject={setToReject}
          onDelete={(v) => deleteMutation.mutate(v.id)}
        />
      )}

      <ApproveVendorModal
        vendor={toApprove}
        loading={approveMutation.isPending}
        onCancel={() => setToApprove(null)}
        onConfirm={async () => {
          await approveMutation.mutateAsync(toApprove.id);
          setToApprove(null);
        }}
      />

      <RejectVendorModal
        vendor={toReject}
        loading={rejectMutation.isPending}
        onCancel={() => setToReject(null)}
        onConfirm={async () => {
          await rejectMutation.mutateAsync(toReject.id);
          setToReject(null);
        }}
      />
    </div>
  );
};

export default VendorList;
