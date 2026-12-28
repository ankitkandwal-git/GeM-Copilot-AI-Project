import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ArrowLeft, Award, Check, Pencil, Send, Undo2, X } from "lucide-react";
import {
  awardBidAPI,
  getBidByIdAPI,
  rejectBidAPI,
  shortlistBidAPI,
  submitBidAPI,
  withdrawBidAPI,
} from "../../services/bid.api";
import BidStatusBadge from "../../components/bids/BidStatusBadge";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const BidDetails = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);
  const role = user?.role_name;
  const queryClient = useQueryClient();

  const { data: bid, isLoading, isError } = useQuery({
    queryKey: ["bids", String(id)],
    queryFn: () => getBidByIdAPI(id),
    enabled: Boolean(id),
  });

  const makeMutation = (fn, msg) =>
    useMutation({
      mutationFn: fn,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["bids"] });
        queryClient.invalidateQueries({ queryKey: ["bids", String(id)] });
        toast.success(msg);
      },
      onError: (err) => toast.error(err.response?.data?.message || "Action failed"),
    });

  const submitMutation = makeMutation(submitBidAPI, "Bid submitted");
  const withdrawMutation = makeMutation(withdrawBidAPI, "Bid withdrawn");
  const shortlistMutation = makeMutation(shortlistBidAPI, "Bid shortlisted");
  const rejectMutation = makeMutation(rejectBidAPI, "Bid rejected");
  const awardMutation = makeMutation(awardBidAPI, "Bid awarded");

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (isError || !bid) {
    return (
      <EmptyState
        title="Bid not found"
        description="This bid does not exist or you do not have permission to view it."
        action={
          <Link to="/bids">
            <Button>Back to Bids</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/bids"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Bids
        </Link>

        <div className="flex flex-wrap gap-2">
          {role === "Vendor" && bid.status === "Draft" && (
            <>
              <Link to={`/bids/${bid.id}/edit`}>
                <Button variant="secondary">
                  <Pencil className="h-4 w-4" /> Edit
                </Button>
              </Link>
              <Button
                loading={submitMutation.isPending}
                onClick={() => submitMutation.mutate(bid.id)}
              >
                <Send className="h-4 w-4" /> Submit Bid
              </Button>
            </>
          )}
          {role === "Vendor" && bid.status === "Submitted" && (
            <Button
              variant="secondary"
              loading={withdrawMutation.isPending}
              onClick={() => withdrawMutation.mutate(bid.id)}
            >
              <Undo2 className="h-4 w-4" /> Withdraw
            </Button>
          )}
          {role === "Procurement Officer" && bid.status === "Submitted" && (
            <>
              <Button
                loading={shortlistMutation.isPending}
                onClick={() => shortlistMutation.mutate(bid.id)}
              >
                <Check className="h-4 w-4" /> Shortlist
              </Button>
              <Button
                variant="danger"
                loading={rejectMutation.isPending}
                onClick={() => rejectMutation.mutate(bid.id)}
              >
                <X className="h-4 w-4" /> Reject
              </Button>
            </>
          )}
          {role === "Procurement Officer" && bid.status === "Shortlisted" && (
            <Button
              loading={awardMutation.isPending}
              onClick={() => awardMutation.mutate(bid.id)}
            >
              <Award className="h-4 w-4" /> Award Bid
            </Button>
          )}
        </div>
      </div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {bid.bid_number}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Tender #{bid.tender_id}
            </h1>
          </div>
          <BidStatusBadge status={bid.status} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Quoted Amount</p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              ₹{Number(bid.quoted_amount).toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Delivery Days</p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              {bid.delivery_days} days
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Submitted At</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {bid.submitted_at
                ? new Date(bid.submitted_at).toLocaleString("en-IN")
                : "Draft"}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Technical Proposal</h2>
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">
              {bid.technical_proposal}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Financial Proposal</h2>
            <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">
              {bid.financial_proposal}
            </p>
          </div>
          {bid.remarks && (
            <div>
              <h2 className="text-sm font-bold text-slate-900">Remarks</h2>
              <p className="mt-1 text-sm text-slate-600">{bid.remarks}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default BidDetails;
