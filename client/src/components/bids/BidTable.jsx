import DataTable from "../tables/DataTable";
import BidStatusBadge from "./BidStatusBadge";
import BidActions from "./BidActions";

const BidTable = ({
  bids = [],
  loading = false,
  role,
  onSubmit,
  onWithdraw,
  onShortlist,
  onReject,
  onAward,
  onDelete,
}) => {
  const columns = [
    {
      key: "bid_number",
      label: "Bid Number",
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-blue-700">{row.bid_number}</span>
      ),
    },
    {
      key: "tender_id",
      label: "Tender ID",
      sortable: true,
      render: (row) => `#${row.tender_id}`,
    },
    {
      key: "quoted_amount",
      label: "Quoted Amount",
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-slate-900">
          ₹{Number(row.quoted_amount || 0).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      key: "delivery_days",
      label: "Delivery",
      sortable: true,
      render: (row) => `${row.delivery_days} days`,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => <BidStatusBadge status={row.status} />,
    },
    {
      key: "created_at",
      label: "Created",
      sortable: true,
      render: (row) =>
        row.created_at
          ? new Date(row.created_at).toLocaleDateString("en-IN")
          : "—",
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <BidActions
          bid={row}
          role={role}
          onSubmit={onSubmit}
          onWithdraw={onWithdraw}
          onShortlist={onShortlist}
          onReject={onReject}
          onAward={onAward}
          onDelete={onDelete}
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={bids}
      loading={loading}
      emptyTitle="No bids found"
      emptyDescription="Try adjusting your search or submit a new bid."
    />
  );
};

export default BidTable;
