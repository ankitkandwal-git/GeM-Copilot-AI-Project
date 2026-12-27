import {
  Award,
  Clock,
  FileSpreadsheet,
  Gavel,
  Send,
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
  { name: "Jan", value: 2 },
  { name: "Feb", value: 4 },
  { name: "Mar", value: 3 },
  { name: "Apr", value: 5 },
];

const VendorDashboard = ({ user }) => (
  <div className="space-y-6">
    <DashboardHeader
      title="Vendor Dashboard"
      subtitle="Track your bids, available tenders, and awarded contracts"
    />
    <WelcomeBanner user={user} />

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="My Bids" value="9" icon={Gavel} color="blue" />
      <StatCard title="Available Tenders" value="18" icon={FileSpreadsheet} color="indigo" trend="+4" />
      <StatCard title="Won Contracts" value="3" icon={Award} color="green" trend="+1" />
      <StatCard title="Pending Bids" value="4" icon={Clock} color="amber" />
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <QuickActionCard title="Submit Bid" description="Respond to a published tender" icon={Send} to="/bids" />
      <QuickActionCard title="View Tenders" description="Explore open opportunities" icon={FileSpreadsheet} to="/tenders" />
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <ChartCard title="My Monthly Bids" type="bar" data={BAR_DATA} />
        <RecentActivity />
      </div>
      <div className="space-y-4">
        <NotificationPanel />
        <ProfileCard user={user} />
      </div>
    </div>
  </div>
);

export default VendorDashboard;
