import api from "../api/axios";

export const uploadDocumentAPI = async ({ file, tenderId }) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("tenderId", tenderId);

  const { data } = await api.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data?.data ?? data;
};

export const getDocumentsByTenderAPI = async (tenderId) => {
  const { data } = await api.get(`/documents/tender/${tenderId}`);
  return data?.data ?? data;
};

export const getDocumentByIdAPI = async (id) => {
  const { data } = await api.get(`/documents/${id}`);
  return data?.data ?? data;
};

export const getDocumentTextAPI = async (id) => {
  const { data } = await api.get(`/documents/${id}/text`);
  return data?.data ?? data;
};

export const deleteDocumentAPI = async (id) => {
  const { data } = await api.delete(`/documents/${id}`);
  return data?.data ?? data;
};
