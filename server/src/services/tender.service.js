const ApiError = require("../utils/ApiError.js");
const { TENDER_STATUS } = require("../constants/tenderStatus.js");
const tenderRepository = require("../repositories/tender.repository.js");

const generateTenderNumber = async () => {
  const year = new Date().getFullYear();
  const prefix = `GEM-${year}-`;
  const lastNumber = await tenderRepository.getLastTenderNumberForYear(prefix);

  if (!lastNumber) {
    return `${prefix}00001`;
  }

  const lastSeq = Number(lastNumber.split("-").pop()) || 0;
  const nextSeq = String(lastSeq + 1).padStart(5, "0");
  return `${prefix}${nextSeq}`;
};

const createTender = async (data, userId) => {
  const tender_number = await generateTenderNumber();

  return tenderRepository.createTender({
    ...data,
    tender_number,
    status: TENDER_STATUS.DRAFT,
    created_by: userId,
  });
};

const getAllTenders = async () => {
  return tenderRepository.findAllTenders();
};

const getTenderById = async (id) => {
  const tender = await tenderRepository.findTenderById(id);
  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }
  return tender;
};

const updateTender = async (id, data) => {
  const existing = await getTenderById(id);

  if (existing.status !== TENDER_STATUS.DRAFT) {
    throw new ApiError(
      409,
      `Cannot edit tender in '${existing.status}' status. Only Draft tenders can be updated.`
    );
  }

  const startDate = new Date(data.bid_start_date ?? existing.bid_start_date);
  const endDate = new Date(data.bid_end_date ?? existing.bid_end_date);
  if (endDate <= startDate) {
    throw new ApiError(400, "bid_end_date must be after bid_start_date");
  }

  return tenderRepository.updateTender(id, data);
};

const publishTender = async (id) => {
  const existing = await getTenderById(id);

  if (existing.status !== TENDER_STATUS.DRAFT) {
    throw new ApiError(
      409,
      `Only Draft tenders can be published. Current status: '${existing.status}'`
    );
  }

  return tenderRepository.updateTenderStatus(id, TENDER_STATUS.PUBLISHED);
};

const closeTender = async (id) => {
  const existing = await getTenderById(id);

  if (existing.status !== TENDER_STATUS.PUBLISHED) {
    throw new ApiError(
      409,
      `Only Published tenders can be closed. Current status: '${existing.status}'`
    );
  }

  return tenderRepository.updateTenderStatus(id, TENDER_STATUS.CLOSED);
};

const deleteTender = async (id) => {
  await getTenderById(id);
  return tenderRepository.softDeleteTender(id);
};

module.exports = {
  createTender,
  getAllTenders,
  getTenderById,
  updateTender,
  publishTender,
  closeTender,
  deleteTender,
};
