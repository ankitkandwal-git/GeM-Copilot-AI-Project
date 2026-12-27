import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCreateVendor } from "../hooks/useCreateVendor";
import VendorForm from "../components/VendorForm";
import Card from "../../../components/common/Card";

const CreateVendor = () => {
  const navigate = useNavigate();
  const createMutation = useCreateVendor();

  const handleSubmit = async (payload) => {
    const created = await createMutation.mutateAsync(payload);
    navigate(created?.id ? `/vendors/${created.id}` : "/vendors");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/vendors"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Vendors
      </Link>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Register Vendor</h1>
        <p className="mt-1 text-sm text-slate-500">
          New vendor profiles start in Pending status awaiting approval.
        </p>
      </div>
      <Card>
        <VendorForm
          onSubmit={handleSubmit}
          loading={createMutation.isPending}
          submitLabel="Register Vendor"
        />
      </Card>
    </div>
  );
};

export default CreateVendor;
