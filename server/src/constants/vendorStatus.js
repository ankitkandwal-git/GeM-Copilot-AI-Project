const VENDOR_STATUS = Object.freeze({
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  BLOCKED: "Blocked",
});

const VENDOR_STATUS_VALUES = Object.freeze(Object.values(VENDOR_STATUS));

module.exports = {
  VENDOR_STATUS,
  VENDOR_STATUS_VALUES,
};
