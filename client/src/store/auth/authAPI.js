import api from "../../api/axios";

export const loginAPI = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

export const registerAPI = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const logoutAPI = async () => {
  const { data } = await api.post("/auth/logout");
  return data;
};

export const getCurrentUserAPI = async () => {
  const { data } = await api.get("/auth/me");
  return data;
};
