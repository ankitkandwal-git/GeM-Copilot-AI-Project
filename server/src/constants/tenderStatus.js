const TENDER_STATUS = Object.freeze({
  DRAFT: "Draft",
  PUBLISHED: "Published",
  CLOSED: "Closed",
  CANCELLED: "Cancelled",
});

const TENDER_STATUS_VALUES = Object.freeze(Object.values(TENDER_STATUS));

module.exports = {
  TENDER_STATUS,
  TENDER_STATUS_VALUES,
};
