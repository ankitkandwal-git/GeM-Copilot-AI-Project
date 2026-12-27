import api from "../../../api/axios";

export const getTendersAPI = async () => {
  const { data } = await api.get("/tenders");
  return data?.data ?? data;
};

export const getTenderByIdAPI = async (id) => {
  const { data } = await api.get(`/tenders/${id}`);
  return data?.data ?? data;
};

export const createTenderAPI = async (payload) => {
  const { data } = await api.post("/tenders", payload);
  return data?.data ?? data;
};

export const updateTenderAPI = async ({ id, payload }) => {
  const { data } = await api.put(`/tenders/${id}`, payload);
  return data?.data ?? data;
};

export const publishTenderAPI = async (id) => {
  const { data } = await api.patch(`/tenders/${id}/publish`);
  return data?.data ?? data;
};

export const closeTenderAPI = async (id) => {
  const { data } = await api.patch(`/tenders/${id}/close`);
  return data?.data ?? data;
};

export const deleteTenderAPI = async (id) => {
  const { data } = await api.delete(`/tenders/${id}`);
  return data?.data ?? data;
};
