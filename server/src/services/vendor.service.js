const ApiError = require("../utils/ApiError.js");
const { VENDOR_STATUS } = require("../constants/vendorStatus.js");
const vendorRepository = require("../repositories/vendor.repository.js");

const generateVendorCode = async () => {
  const year = new Date().getFullYear();
  const prefix = `VEN-${year}-`;
  const lastCode = await vendorRepository.getLastVendorCodeForYear(prefix);

  if (!lastCode) {
    return `${prefix}00001`;
  }

  const lastSeq = Number(lastCode.split("-").pop()) || 0;
  const nextSeq = String(lastSeq + 1).padStart(5, "0");
  return `${prefix}${nextSeq}`;
};

const assertNoDuplicate = async ({ gst_number, pan_number, email }, excludeId = null) => {
  const duplicate = await vendorRepository.findDuplicateVendor({
    gst_number: gst_number || null,
    pan_number: pan_number || null,
    email: email || null,
    excludeId,
  });

  if (!duplicate) return;

  if (gst_number && duplicate.gst_number === gst_number) {
    throw new ApiError(409, "A vendor with this GST number already exists");
  }
  if (pan_number && duplicate.pan_number === pan_number) {
    throw new ApiError(409, "A vendor with this PAN number already exists");
  }
  if (email && duplicate.email.toLowerCase() === email.toLowerCase()) {
    throw new ApiError(409, "A vendor with this email already exists");
  }
};

const createVendor = async (data, user) => {
  await assertNoDuplicate(data);
  const vendor_code = await generateVendorCode();

  return vendorRepository.createVendor({
    ...data,
    vendor_code,
    status: VENDOR_STATUS.PENDING,
    created_by: user.id,
  });
};

const getAllVendors = async (user) => {
  const createdBy = user.role_name === "Vendor" ? user.id : null;
  return vendorRepository.findAllVendors({ createdBy });
};

const getVendorById = async (id, user) => {
  const vendor = await vendorRepository.findVendorById(id);
  if (!vendor) {
    throw new ApiError(404, "Vendor not found");
  }

  if (user.role_name === "Vendor" && vendor.created_by !== user.id) {
    throw new ApiError(403, "Forbidden: You can only access your own vendor profile");
  }

  return vendor;
};

const updateVendor = async (id, data, user) => {
  const existing = await getVendorById(id, user);

  await assertNoDuplicate(
    {
      gst_number: data.gst_number ?? existing.gst_number,
      pan_number: data.pan_number ?? existing.pan_number,
      email: data.email ?? existing.email,
    },
    id
  );

  return vendorRepository.updateVendor(id, data);
};

const approveVendor = async (id) => {
  const existing = await vendorRepository.findVendorById(id);
  if (!existing) throw new ApiError(404, "Vendor not found");

  if (existing.status === VENDOR_STATUS.APPROVED) {
    throw new ApiError(409, "Vendor is already approved");
  }
  if (existing.status === VENDOR_STATUS.BLOCKED) {
    throw new ApiError(409, "Blocked vendor cannot be approved directly");
  }

  return vendorRepository.updateVendorStatus(id, VENDOR_STATUS.APPROVED);
};

const rejectVendor = async (id) => {
  const existing = await vendorRepository.findVendorById(id);
  if (!existing) throw new ApiError(404, "Vendor not found");

  if (existing.status === VENDOR_STATUS.REJECTED) {
    throw new ApiError(409, "Vendor is already rejected");
  }

  return vendorRepository.updateVendorStatus(id, VENDOR_STATUS.REJECTED);
};

const blockVendor = async (id) => {
  const existing = await vendorRepository.findVendorById(id);
  if (!existing) throw new ApiError(404, "Vendor not found");

  if (existing.status === VENDOR_STATUS.BLOCKED) {
    throw new ApiError(409, "Vendor is already blocked");
  }

  return vendorRepository.updateVendorStatus(id, VENDOR_STATUS.BLOCKED);
};

const deleteVendor = async (id) => {
  const existing = await vendorRepository.findVendorById(id);
  if (!existing) throw new ApiError(404, "Vendor not found");

  return vendorRepository.softDeleteVendor(id);
};

module.exports = {
  createVendor,
  getAllVendors,
  getVendorById,
  updateVendor,
  approveVendor,
  rejectVendor,
  blockVendor,
  deleteVendor,
};
