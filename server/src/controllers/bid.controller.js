const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const bidService = require("../services/bid.service.js");

const createBid = asyncHandler(async (req, res) => {
  const bid = await bidService.createBid(req.validateData.body, req.user);
  res
    .status(201)
    .json(new ApiResponse(201, "Bid created successfully", bid));
});

const getAllBids = asyncHandler(async (req, res) => {
  const bids = await bidService.getAllBids(req.user);
  res
    .status(200)
    .json(new ApiResponse(200, "Bids fetched successfully", bids));
});

const getBidById = asyncHandler(async (req, res) => {
  const bid = await bidService.getBidById(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Bid fetched successfully", bid));
});

const updateBid = asyncHandler(async (req, res) => {
  const bid = await bidService.updateBid(
    req.validateData.params.id,
    req.validateData.body,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Bid updated successfully", bid));
});

const submitBid = asyncHandler(async (req, res) => {
  const bid = await bidService.submitBid(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Bid submitted successfully", bid));
});

const withdrawBid = asyncHandler(async (req, res) => {
  const bid = await bidService.withdrawBid(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Bid withdrawn successfully", bid));
});

const shortlistBid = asyncHandler(async (req, res) => {
  const bid = await bidService.shortlistBid(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Bid shortlisted successfully", bid));
});

const rejectBid = asyncHandler(async (req, res) => {
  const bid = await bidService.rejectBid(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Bid rejected successfully", bid));
});

const awardBid = asyncHandler(async (req, res) => {
  const bid = await bidService.awardBid(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Bid awarded successfully", bid));
});

const deleteBid = asyncHandler(async (req, res) => {
  const bid = await bidService.deleteBid(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Bid deleted successfully", bid));
});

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
