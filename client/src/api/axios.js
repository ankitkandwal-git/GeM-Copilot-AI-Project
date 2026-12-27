import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

let getStore = null;
export const injectStore = (storeGetter) => {
  getStore = storeGetter;
};

api.interceptors.request.use(
  (config) => {
    const token = getStore ? getStore().getState().auth.accessToken : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401 && getStore) {
      const store = getStore();
      if (store.getState().auth.accessToken) {
        store.dispatch({ type: "auth/logout" });
      }
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
