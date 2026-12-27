import api from "../../../api/axios";

export const getVendorsAPI = async () => {
  const { data } = await api.get("/vendors");
  return data?.data ?? data;
};

export const getVendorByIdAPI = async (id) => {
  const { data } = await api.get(`/vendors/${id}`);
  return data?.data ?? data;
};

export const createVendorAPI = async (payload) => {
  const { data } = await api.post("/vendors", payload);
  return data?.data ?? data;
};

export const updateVendorAPI = async ({ id, payload }) => {
  const { data } = await api.put(`/vendors/${id}`, payload);
  return data?.data ?? data;
};

export const approveVendorAPI = async (id) => {
  const { data } = await api.patch(`/vendors/${id}/approve`);
  return data?.data ?? data;
};

export const rejectVendorAPI = async (id) => {
  const { data } = await api.patch(`/vendors/${id}/reject`);
  return data?.data ?? data;
};

export const blockVendorAPI = async (id) => {
  const { data } = await api.patch(`/vendors/${id}/block`);
  return data?.data ?? data;
};

export const deleteVendorAPI = async (id) => {
  const { data } = await api.delete(`/vendors/${id}`);
  return data?.data ?? data;
};
