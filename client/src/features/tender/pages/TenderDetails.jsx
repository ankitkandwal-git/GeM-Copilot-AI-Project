import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle2, IndianRupee, Lock, Pencil } from "lucide-react";
import { useTender } from "../hooks/useTender";
import { useCloseTender, usePublishTender } from "../hooks/useUpdateTender";
import TenderStatusBadge from "../components/TenderStatusBadge";
import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";
import Loader from "../../../components/common/Loader";
import EmptyState from "../../../components/common/EmptyState";

const TenderDetails = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role_name === "Admin";

  const { data: tender, isLoading, isError } = useTender(id);
  const publishMutation = usePublishTender();
  const closeMutation = useCloseTender();

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (isError || !tender) {
    return (
      <EmptyState
        title="Tender not found"
        description="The requested tender may have been deleted or does not exist."
        action={
          <Link to="/tenders">
            <Button>Back to Tenders</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/tenders"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tenders
        </Link>

        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            {tender.status === "Draft" && (
              <>
                <Link to={`/tenders/${tender.id}/edit`}>
                  <Button variant="secondary">
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                </Link>
                <Button
                  loading={publishMutation.isPending}
                  onClick={() => publishMutation.mutate(tender.id)}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Publish
                </Button>
              </>
            )}
            {tender.status === "Published" && (
              <Button
                variant="danger"
                loading={closeMutation.isPending}
                onClick={() => closeMutation.mutate(tender.id)}
              >
                <Lock className="h-4 w-4" />
                Close Tender
              </Button>
            )}
          </div>
        )}
      </div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              {tender.tender_number}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {tender.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{tender.department}</p>
          </div>
          <TenderStatusBadge status={tender.status} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <IndianRupee className="h-3.5 w-3.5" /> Estimated Value
            </p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              ₹{Number(tender.estimated_value).toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Calendar className="h-3.5 w-3.5" /> Bid Start Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {new Date(tender.bid_start_date).toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Calendar className="h-3.5 w-3.5" /> Bid Closing Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {new Date(tender.bid_end_date).toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-bold text-slate-900">Description</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
            {tender.description}
          </p>
        </div>
      </Card>
    </div>
  );
};

export default TenderDetails;
