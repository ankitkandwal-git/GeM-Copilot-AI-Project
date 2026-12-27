import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTender } from "../hooks/useTender";
import { useUpdateTender } from "../hooks/useUpdateTender";
import TenderForm from "../components/TenderForm";
import Card from "../../../components/common/Card";
import Loader from "../../../components/common/Loader";
import EmptyState from "../../../components/common/EmptyState";

const EditTender = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: tender, isLoading, isError } = useTender(id);
  const updateMutation = useUpdateTender();

  const handleSubmit = async (payload) => {
    await updateMutation.mutateAsync({ id, payload });
    navigate(`/tenders/${id}`);
  };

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
        description="Unable to load tender for editing."
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to={`/tenders/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Tender
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Edit {tender.tender_number}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Only Draft tenders can be edited.
        </p>
      </div>

      <Card>
        <TenderForm
          defaultValues={tender}
          onSubmit={handleSubmit}
          loading={updateMutation.isPending}
          submitLabel="Update Tender"
        />
      </Card>
    </div>
  );
};

export default EditTender;
