import { useSelector } from "react-redux";
import AdminDashboard from "./dashboard/AdminDashboard";
import OfficerDashboard from "./dashboard/OfficerDashboard";
import VendorDashboard from "./dashboard/VendorDashboard";

const Dashboard = () => {
  const user = useSelector((state) => state.auth.user);
  const role = user?.role_name;

  if (role === "Procurement Officer") {
    return <OfficerDashboard user={user} />;
  }
  if (role === "Vendor") {
    return <VendorDashboard user={user} />;
  }
  return <AdminDashboard user={user} />;
};

export default Dashboard;
