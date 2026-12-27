const ApiError = require("../utils/ApiError.js");
const { BID_STATUS, BID_TRANSITIONS } = require("../constants/bidStatus.js");
const { TENDER_STATUS } = require("../constants/tenderStatus.js");
const { VENDOR_STATUS } = require("../constants/vendorStatus.js");
const bidRepository = require("../repositories/bid.repository.js");
const tenderRepository = require("../repositories/tender.repository.js");
const vendorRepository = require("../repositories/vendor.repository.js");

const generateBidNumber = async () => {
  const year = new Date().getFullYear();
  const prefix = `BID-${year}-`;
  const lastNumber = await bidRepository.getLastBidNumberForYear(prefix);

  if (!lastNumber) {
    return `${prefix}00001`;
  }

  const lastSeq = Number(lastNumber.split("-").pop()) || 0;
  const nextSeq = String(lastSeq + 1).padStart(5, "0");
  return `${prefix}${nextSeq}`;
};

const assertTransitionAllowed = (currentStatus, nextStatus) => {
  const allowed = BID_TRANSITIONS[currentStatus] || [];
  if (!allowed.includes(nextStatus)) {
    throw new ApiError(
      400,
      `Invalid bid status transition from '${currentStatus}' to '${nextStatus}'`
    );
  }
};

const assertVendorEligibility = (vendor, user) => {
  if (!vendor) {
    throw new ApiError(404, "Vendor not found");
  }
  if (user.role_name === "Vendor" && vendor.created_by !== user.id) {
    throw new ApiError(403, "Forbidden: You can only bid using your own vendor profile");
  }
  if (vendor.status === VENDOR_STATUS.BLOCKED) {
    throw new ApiError(403, "Blocked vendors cannot submit bids");
  }
  if (vendor.status !== VENDOR_STATUS.APPROVED) {
    throw new ApiError(403, `Vendor must be Approved to bid. Current status: '${vendor.status}'`);
  }
};

const assertTenderEligibility = (tender) => {
  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }
  if (tender.status !== TENDER_STATUS.PUBLISHED) {
    throw new ApiError(
      400,
      `Tender must be Published to accept bids. Current status: '${tender.status}'`
    );
  }
  if (new Date(tender.bid_end_date) <= new Date()) {
    throw new ApiError(400, "Tender bidding deadline has expired");
  }
};

const createBid = async (data, user) => {
  const [vendor, tender] = await Promise.all([
    vendorRepository.findVendorByUserId(user.id),
    tenderRepository.findTenderById(data.tender_id),
  ]);

  if (!vendor) {
    throw new ApiError(404, "Vendor profile not found");
  }

  assertVendorEligibility(vendor, user);
  assertTenderEligibility(tender);

  const duplicate = await bidRepository.findDuplicateBid(
    data.tender_id,
    vendor.id
  );
  if (duplicate) {
    throw new ApiError(409, "Vendor has already submitted a bid for this tender");
  }

  const bid_number = await generateBidNumber();

  return bidRepository.createBid({
    tender_id: data.tender_id,
    vendor_id: vendor.id,
    quoted_amount: data.quoted_amount,
    delivery_days: data.delivery_days,
    technical_proposal: data.technical_proposal,
    financial_proposal: data.financial_proposal,
    remarks: data.remarks,
    bid_number,
    status: BID_STATUS.DRAFT,
  });
};

const getAllBids = async (user) => {
  const vendorCreatedBy = user.role_name === "Vendor" ? user.id : null;
  return bidRepository.findAllBids({ vendorCreatedBy });
};

const getBidById = async (id, user) => {
  const bid = await bidRepository.findBidById(id);
  if (!bid) {
    throw new ApiError(404, "Bid not found");
  }
  if (user.role_name === "Vendor" && bid.vendor_owner_id !== user.id) {
    throw new ApiError(403, "Forbidden: You can only access your own bids");
  }
  return bid;
};

const updateBid = async (id, data, user) => {
  const existing = await getBidById(id, user);

  if (existing.status !== BID_STATUS.DRAFT) {
    throw new ApiError(
      400,
      `Only Draft bids can be updated. Current status: '${existing.status}'`
    );
  }

  return bidRepository.updateBid(id, data);
};

const submitBid = async (id, user) => {
  const existing = await getBidById(id, user);
  assertTransitionAllowed(existing.status, BID_STATUS.SUBMITTED);

  const [vendor, tender] = await Promise.all([
    vendorRepository.findVendorById(existing.vendor_id),
    tenderRepository.findTenderById(existing.tender_id),
  ]);

  assertVendorEligibility(vendor, user);
  assertTenderEligibility(tender);

  return bidRepository.updateBidStatus(id, BID_STATUS.SUBMITTED, true);
};

const withdrawBid = async (id, user) => {
  const existing = await getBidById(id, user);
  assertTransitionAllowed(existing.status, BID_STATUS.WITHDRAWN);
  return bidRepository.updateBidStatus(id, BID_STATUS.WITHDRAWN);
};

const shortlistBid = async (id) => {
  const existing = await bidRepository.findBidById(id);
  if (!existing) throw new ApiError(404, "Bid not found");

  assertTransitionAllowed(existing.status, BID_STATUS.SHORTLISTED);
  return bidRepository.updateBidStatus(id, BID_STATUS.SHORTLISTED);
};

const rejectBid = async (id) => {
  const existing = await bidRepository.findBidById(id);
  if (!existing) throw new ApiError(404, "Bid not found");

  assertTransitionAllowed(existing.status, BID_STATUS.REJECTED);
  return bidRepository.updateBidStatus(id, BID_STATUS.REJECTED);
};

const awardBid = async (id) => {
  const existing = await bidRepository.findBidById(id);
  if (!existing) throw new ApiError(404, "Bid not found");

  assertTransitionAllowed(existing.status, BID_STATUS.AWARDED);
  return bidRepository.updateBidStatus(id, BID_STATUS.AWARDED);
};

const deleteBid = async (id) => {
  const existing = await bidRepository.findBidById(id);
  if (!existing) throw new ApiError(404, "Bid not found");

  if (existing.status === BID_STATUS.AWARDED) {
    throw new ApiError(409, "Awarded bids cannot be deleted");
  }

  return bidRepository.softDeleteBid(id);
};

module.exports = {
  createBid,
  getAllBids,
  getBidById,
  updateBid,
  submitBid,
  withdrawBid,
  shortlistBid,
  rejectBid,
  awardBid,
  deleteBid,
};
