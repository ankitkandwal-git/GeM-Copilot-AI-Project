import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useVendor } from "../hooks/useVendor";
import { useUpdateVendor } from "../hooks/useUpdateVendor";
import VendorForm from "../components/VendorForm";
import Card from "../../../components/common/Card";
import Loader from "../../../components/common/Loader";
import EmptyState from "../../../components/common/EmptyState";

const EditVendor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: vendor, isLoading, isError } = useVendor(id);
  const updateMutation = useUpdateVendor();

  const handleSubmit = async (payload) => {
    await updateMutation.mutateAsync({ id, payload });
    navigate(`/vendors/${id}`);
  };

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
        description="Unable to load vendor for editing."
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to={`/vendors/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Vendor
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">
        Edit {vendor.company_name}
      </h1>
      <Card>
        <VendorForm
          defaultValues={vendor}
          onSubmit={handleSubmit}
          loading={updateMutation.isPending}
          submitLabel="Update Vendor"
        />
      </Card>
    </div>
  );
};

export default EditVendor;
