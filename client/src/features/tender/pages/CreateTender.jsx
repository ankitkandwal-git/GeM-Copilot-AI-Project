import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCreateTender } from "../hooks/useCreateTender";
import TenderForm from "../components/TenderForm";
import Card from "../../../components/common/Card";

const CreateTender = () => {
  const navigate = useNavigate();
  const createMutation = useCreateTender();

  const handleSubmit = async (payload) => {
    const created = await createMutation.mutateAsync(payload);
    navigate(created?.id ? `/tenders/${created.id}` : "/tenders");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/tenders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Tenders
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Create New Tender</h1>
        <p className="mt-1 text-sm text-slate-500">
          New tenders start in Draft status and can be published by an Admin.
        </p>
      </div>

      <Card>
        <TenderForm
          onSubmit={handleSubmit}
          loading={createMutation.isPending}
          submitLabel="Create Tender"
        />
      </Card>
    </div>
  );
};

export default CreateTender;
