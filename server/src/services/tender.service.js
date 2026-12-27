const ApiError = require("../utils/ApiError.js");
const { TENDER_STATUS } = require("../constants/tenderStatus.js");
const tenderRepository = require("../repositories/tender.repository.js");
const { getCache, setCache, deleteCache } = require("../utils/cache.js");

const TENDERS_LIST_KEY = "tenders:all";
const tenderKey = (id) => `tenders:${id}`;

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

  const created = await tenderRepository.createTender({
    ...data,
    tender_number,
    status: TENDER_STATUS.DRAFT,
    created_by: userId,
  });
  await deleteCache(TENDERS_LIST_KEY);
  return created;
};

const getAllTenders = async () => {
  const cached = await getCache(TENDERS_LIST_KEY);
  if (cached) return cached;

  const tenders = await tenderRepository.findAllTenders();
  await setCache(TENDERS_LIST_KEY, tenders, 300);
  return tenders;
};

const getTenderById = async (id) => {
  const cached = await getCache(tenderKey(id));
  if (cached) return cached;

  const tender = await tenderRepository.findTenderById(id);
  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }
  await setCache(tenderKey(id), tender, 300);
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

  const updated = await tenderRepository.updateTender(id, data);
  await deleteCache(TENDERS_LIST_KEY, tenderKey(id));
  return updated;
};

const publishTender = async (id) => {
  const existing = await getTenderById(id);

  if (existing.status !== TENDER_STATUS.DRAFT) {
    throw new ApiError(
      409,
      `Only Draft tenders can be published. Current status: '${existing.status}'`
    );
  }

  const updated = await tenderRepository.updateTenderStatus(
    id,
    TENDER_STATUS.PUBLISHED
  );
  await deleteCache(TENDERS_LIST_KEY, tenderKey(id));
  return updated;
};

const closeTender = async (id) => {
  const existing = await getTenderById(id);

  if (existing.status !== TENDER_STATUS.PUBLISHED) {
    throw new ApiError(
      409,
      `Only Published tenders can be closed. Current status: '${existing.status}'`
    );
  }

  const updated = await tenderRepository.updateTenderStatus(
    id,
    TENDER_STATUS.CLOSED
  );
  await deleteCache(TENDERS_LIST_KEY, tenderKey(id));
  return updated;
};

const deleteTender = async (id) => {
  await getTenderById(id);
  const deleted = await tenderRepository.softDeleteTender(id);
  await deleteCache(TENDERS_LIST_KEY, tenderKey(id));
  return deleted;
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
