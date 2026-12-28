import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import { getBidByIdAPI, updateBidAPI } from "../../services/bid.api";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const editBidSchema = z.object({
  quoted_amount: z.coerce.number().positive("Amount must be greater than 0"),
  delivery_days: z.coerce.number().int().positive("Delivery days must be > 0"),
  technical_proposal: z.string().trim().min(10, "At least 10 characters"),
  financial_proposal: z.string().trim().min(10, "At least 10 characters"),
  remarks: z.string().trim().optional(),
});

const EditBid = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: bid, isLoading, isError } = useQuery({
    queryKey: ["bids", String(id)],
    queryFn: () => getBidByIdAPI(id),
    enabled: Boolean(id),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(editBidSchema) });

  useEffect(() => {
    if (bid) {
      reset({
        quoted_amount: bid.quoted_amount,
        delivery_days: bid.delivery_days,
        technical_proposal: bid.technical_proposal,
        financial_proposal: bid.financial_proposal,
        remarks: bid.remarks || "",
      });
    }
  }, [bid, reset]);

  const updateMutation = useMutation({
    mutationFn: updateBidAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bids"] });
      queryClient.invalidateQueries({ queryKey: ["bids", String(id)] });
      toast.success("Bid updated successfully");
      navigate(`/bids/${id}`);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to update bid");
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (isError || !bid) {
    return <EmptyState title="Bid not found" description="Unable to load bid for editing." />;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to={`/bids/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Bid
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">Edit {bid.bid_number}</h1>
      <Card>
        <form
          onSubmit={handleSubmit((payload) => updateMutation.mutate({ id, payload }))}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Quoted Amount (INR)" type="number" step="0.01" error={errors.quoted_amount?.message} {...register("quoted_amount")} />
            <Input label="Delivery Days" type="number" error={errors.delivery_days?.message} {...register("delivery_days")} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="technical_proposal" className="block text-sm font-medium text-slate-700">
              Technical Proposal
            </label>
            <textarea
              id="technical_proposal"
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
              {...register("technical_proposal")}
            />
            {errors.technical_proposal && (
              <p className="text-xs font-medium text-red-600">{errors.technical_proposal.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="financial_proposal" className="block text-sm font-medium text-slate-700">
              Financial Proposal
            </label>
            <textarea
              id="financial_proposal"
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
              {...register("financial_proposal")}
            />
            {errors.financial_proposal && (
              <p className="text-xs font-medium text-red-600">{errors.financial_proposal.message}</p>
            )}
          </div>
          <Input label="Remarks (optional)" error={errors.remarks?.message} {...register("remarks")} />
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={updateMutation.isPending}>
              Update Bid
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default EditBid;
