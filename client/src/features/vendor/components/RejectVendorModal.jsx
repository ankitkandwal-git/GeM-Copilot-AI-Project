import Button from "../../../components/common/Button";

const RejectVendorModal = ({ vendor, loading, onCancel, onConfirm }) => {
  if (!vendor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <h3 className="text-lg font-bold text-slate-900">Reject Vendor?</h3>
        <p className="mt-2 text-sm text-slate-600">
          Reject{" "}
          <span className="font-semibold text-slate-900">
            {vendor.company_name}
          </span>{" "}
          ({vendor.vendor_code})? They will not be able to bid on tenders.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading}>
            Reject
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RejectVendorModal;
