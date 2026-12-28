import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import { createBidAPI } from "../../services/bid.api";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const createBidSchema = z.object({
  tender_id: z.coerce.number().int().positive("Enter a valid Tender ID"),
  quoted_amount: z.coerce.number().positive("Amount must be greater than 0"),
  delivery_days: z.coerce.number().int().positive("Delivery days must be > 0"),
  technical_proposal: z.string().trim().min(10, "At least 10 characters"),
  financial_proposal: z.string().trim().min(10, "At least 10 characters"),
  remarks: z.string().trim().optional(),
});

const SubmitBid = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(createBidSchema) });

  const createMutation = useMutation({
    mutationFn: createBidAPI,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ["bids"] });
      toast.success("Draft bid created successfully");
      navigate(created?.id ? `/bids/${created.id}` : "/bids");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to create bid");
    },
  });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/bids"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Bids
      </Link>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Create Bid</h1>
        <p className="mt-1 text-sm text-slate-500">
          Your vendor profile is resolved automatically from your JWT login.
        </p>
      </div>
      <Card>
        <form
          onSubmit={handleSubmit((values) => createMutation.mutate(values))}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input label="Tender ID" type="number" error={errors.tender_id?.message} {...register("tender_id")} />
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
            <Button type="submit" loading={createMutation.isPending}>
              Save Draft Bid
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default SubmitBid;
