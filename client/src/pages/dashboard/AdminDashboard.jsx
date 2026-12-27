import {
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  FolderClosed,
  FolderOpen,
  PlusCircle,
  Users,
} from "lucide-react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import QuickActionCard from "../../components/dashboard/QuickActionCard";
import RecentActivity from "../../components/dashboard/RecentActivity";
import NotificationPanel from "../../components/dashboard/NotificationPanel";
import ProfileCard from "../../components/dashboard/ProfileCard";
import ChartCard from "../../components/dashboard/ChartCard";

const BAR_DATA = [
  { name: "Jan", value: 12 },
  { name: "Feb", value: 19 },
  { name: "Mar", value: 15 },
  { name: "Apr", value: 24 },
];

const PIE_DATA = [
  { name: "Open", value: 18 },
  { name: "Awarded", value: 32 },
  { name: "Closed", value: 14 },
  { name: "Draft", value: 9 },
];

const AdminDashboard = ({ user }) => (
  <div className="space-y-6">
    <DashboardHeader
      title="Admin Dashboard"
      subtitle="System-wide procurement metrics and compliance oversight"
    />
    <WelcomeBanner user={user} />

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <StatCard title="Total Users" value="128" icon={Users} color="blue" trend="+8%" />
      <StatCard title="Total Vendors" value="64" icon={Building2} color="indigo" trend="+5%" />
      <StatCard title="Total Tenders" value="73" icon={FileSpreadsheet} color="slate" />
      <StatCard title="Open Tenders" value="18" icon={FolderOpen} color="amber" trend="+3%" />
      <StatCard title="Closed Tenders" value="23" icon={FolderClosed} color="slate" />
      <StatCard title="Awarded" value="32" icon={Award} color="green" trend="+12%" />
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <QuickActionCard title="Create Tender" description="Publish a new GeM tender" icon={PlusCircle} to="/tenders" />
      <QuickActionCard title="Approve Vendor" description="Review pending registrations" icon={CheckCircle2} to="/vendors" />
      <QuickActionCard title="View Reports" description="Compliance analytics overview" icon={BarChart3} to="/dashboard" />
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ChartCard title="Monthly Tenders" type="bar" data={BAR_DATA} />
      <ChartCard title="Tender Status Distribution" type="pie" data={PIE_DATA} />
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <RecentActivity />
      </div>
      <div className="space-y-4">
        <NotificationPanel />
        <ProfileCard user={user} />
      </div>
    </div>
  </div>
);

export default AdminDashboard;
