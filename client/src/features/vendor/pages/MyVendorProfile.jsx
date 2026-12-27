import { Link } from "react-router-dom";
import { Pencil, PlusCircle } from "lucide-react";
import { useVendors } from "../hooks/useVendors";
import VendorProfileCard from "../components/VendorProfileCard";
import Button from "../../../components/common/Button";
import Loader from "../../../components/common/Loader";
import EmptyState from "../../../components/common/EmptyState";

const MyVendorProfile = () => {
  const { data: vendors = [], isLoading } = useVendors();
  const profile = vendors[0] || null;

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (!profile) {
    return (
      <EmptyState
        title="No vendor profile yet"
        description="Create your vendor profile to start bidding on published tenders."
        action={
          <Link to="/vendors/new">
            <Button>
              <PlusCircle className="h-4 w-4" /> Create Profile
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Vendor Profile</h1>
        <Link to={`/vendors/${profile.id}/edit`}>
          <Button variant="secondary">
            <Pencil className="h-4 w-4" /> Edit Profile
          </Button>
        </Link>
      </div>
      <VendorProfileCard vendor={profile} />
    </div>
  );
};

export default MyVendorProfile;
