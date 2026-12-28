import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { PlusCircle } from "lucide-react";
import {
  awardBidAPI,
  deleteBidAPI,
  getBidsAPI,
  rejectBidAPI,
  shortlistBidAPI,
  submitBidAPI,
  withdrawBidAPI,
} from "../../services/bid.api";
import BidFilters from "../../components/bids/BidFilters";
import BidTable from "../../components/bids/BidTable";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import ApiError from "../../components/common/ApiError";

const BidList = () => {
  const user = useSelector((state) => state.auth.user);
  const role = user?.role_name;
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [bidToDelete, setBidToDelete] = useState(null);

  const { data: bids = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["bids"],
    queryFn: getBidsAPI,
  });

  const makeMutation = (fn, successMsg) =>
    useMutation({
      mutationFn: fn,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["bids"] });
        toast.success(successMsg);
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Action failed");
      },
    });

  const submitMutation = makeMutation(submitBidAPI, "Bid submitted");
  const withdrawMutation = makeMutation(withdrawBidAPI, "Bid withdrawn");
  const shortlistMutation = makeMutation(shortlistBidAPI, "Bid shortlisted");
  const rejectMutation = makeMutation(rejectBidAPI, "Bid rejected");
  const awardMutation = makeMutation(awardBidAPI, "Bid awarded");
  const deleteMutation = makeMutation(deleteBidAPI, "Bid deleted");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bids.filter((b) => {
      const matchesSearch =
        !q ||
        b.bid_number?.toLowerCase().includes(q) ||
        String(b.tender_id || "").includes(q);
      const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [bids, search, statusFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bids</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Track, submit, shortlist, and award vendor bids
          </p>
        </div>
        {role === "Vendor" && (
          <Link to="/bids/new">
            <Button>
              <PlusCircle className="h-4 w-4" />
              New Bid
            </Button>
          </Link>
        )}
      </div>

      <BidFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {isError ? (
        <ApiError
          title="Failed to load bids"
          message="Could not fetch bids from the server."
          onRetry={refetch}
        />
      ) : (
        <BidTable
          bids={filtered}
          loading={isLoading}
          role={role}
          onSubmit={(b) => submitMutation.mutate(b.id)}
          onWithdraw={(b) => withdrawMutation.mutate(b.id)}
          onShortlist={(b) => shortlistMutation.mutate(b.id)}
          onReject={(b) => rejectMutation.mutate(b.id)}
          onAward={(b) => awardMutation.mutate(b.id)}
          onDelete={setBidToDelete}
        />
      )}

      <Modal
        open={Boolean(bidToDelete)}
        title="Delete Bid?"
        description={`Are you sure you want to delete bid ${bidToDelete?.bid_number}?`}
        onClose={() => setBidToDelete(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setBidToDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={deleteMutation.isPending}
              onClick={async () => {
                await deleteMutation.mutateAsync(bidToDelete.id);
                setBidToDelete(null);
              }}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
};

export default BidList;
