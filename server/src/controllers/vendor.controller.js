const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const vendorService = require("../services/vendor.service.js");

const createVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.createVendor(
    req.validateData.body,
    req.user
  );
  res
    .status(201)
    .json(new ApiResponse(201, "Vendor created successfully", vendor));
});

const getAllVendors = asyncHandler(async (req, res) => {
  const vendors = await vendorService.getAllVendors(req.user);
  res
    .status(200)
    .json(new ApiResponse(200, "Vendors fetched successfully", vendors));
});

const getVendorById = asyncHandler(async (req, res) => {
  const vendor = await vendorService.getVendorById(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor fetched successfully", vendor));
});

const updateVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.updateVendor(
    req.validateData.params.id,
    req.validateData.body,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor updated successfully", vendor));
});

const approveVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.approveVendor(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor approved successfully", vendor));
});

const rejectVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.rejectVendor(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor rejected successfully", vendor));
});

const blockVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.blockVendor(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor blocked successfully", vendor));
});

const deleteVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.deleteVendor(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Vendor deleted successfully", vendor));
});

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
