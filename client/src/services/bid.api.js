import api from "../api/axios";

export const getBidsAPI = async () => {
  const { data } = await api.get("/bids");
  return data?.data ?? data;
};

export const getBidByIdAPI = async (id) => {
  const { data } = await api.get(`/bids/${id}`);
  return data?.data ?? data;
};

export const createBidAPI = async (payload) => {
  const { data } = await api.post("/bids", payload);
  return data?.data ?? data;
};

export const updateBidAPI = async ({ id, payload }) => {
  const { data } = await api.put(`/bids/${id}`, payload);
  return data?.data ?? data;
};

export const submitBidAPI = async (id) => {
  const { data } = await api.patch(`/bids/${id}/submit`);
  return data?.data ?? data;
};

export const withdrawBidAPI = async (id) => {
  const { data } = await api.patch(`/bids/${id}/withdraw`);
  return data?.data ?? data;
};

export const shortlistBidAPI = async (id) => {
  const { data } = await api.patch(`/bids/${id}/shortlist`);
  return data?.data ?? data;
};

export const rejectBidAPI = async (id) => {
  const { data } = await api.patch(`/bids/${id}/reject`);
  return data?.data ?? data;
};

export const awardBidAPI = async (id) => {
  const { data } = await api.patch(`/bids/${id}/award`);
  return data?.data ?? data;
};

export const deleteBidAPI = async (id) => {
  const { data } = await api.delete(`/bids/${id}`);
  return data?.data ?? data;
};
