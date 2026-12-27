import {
  Bell,
  CalendarClock,
  ClipboardCheck,
  FileSpreadsheet,
  PlusCircle,
  SearchCheck,
} from "lucide-react";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import QuickActionCard from "../../components/dashboard/QuickActionCard";
import RecentActivity from "../../components/dashboard/RecentActivity";
import NotificationPanel from "../../components/dashboard/NotificationPanel";
import ProfileCard from "../../components/dashboard/ProfileCard";
import ChartCard from "../../components/dashboard/ChartCard";

const AREA_DATA = [
  { name: "Week 1", value: 8 },
  { name: "Week 2", value: 14 },
  { name: "Week 3", value: 11 },
  { name: "Week 4", value: 19 },
];

const OfficerDashboard = ({ user }) => (
  <div className="space-y-6">
    <DashboardHeader
      title="Procurement Officer Dashboard"
      subtitle="Manage tenders, evaluations, and upcoming deadlines"
    />
    <WelcomeBanner user={user} />

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="My Tenders" value="14" icon={FileSpreadsheet} color="blue" />
      <StatCard title="Pending Evaluations" value="6" icon={ClipboardCheck} color="amber" trend="+2" />
      <StatCard title="Today's Notifications" value="5" icon={Bell} color="indigo" />
      <StatCard title="Upcoming Deadlines" value="3" icon={CalendarClock} color="red" />
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <QuickActionCard title="Create Tender" description="Draft a new tender notice" icon={PlusCircle} to="/tenders" />
      <QuickActionCard title="Evaluate Bids" description="Review vendor submissions" icon={SearchCheck} to="/bids" />
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <ChartCard title="Bid Evaluation Activity" type="area" data={AREA_DATA} />
        <RecentActivity />
      </div>
      <div className="space-y-4">
        <NotificationPanel />
        <ProfileCard user={user} />
      </div>
    </div>
  </div>
);

export default OfficerDashboard;
