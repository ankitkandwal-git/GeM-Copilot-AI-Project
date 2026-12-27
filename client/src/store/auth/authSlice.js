import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
      if (action.payload) state.error = null;
    },
    setCredentials(state, action) {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user || null;
      state.accessToken = accessToken || null;
      state.refreshToken = refreshToken || state.refreshToken;
      state.isAuthenticated = Boolean(accessToken);
      state.loading = false;
      state.error = null;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setLoading, setCredentials, setError, logout } =
  authSlice.actions;

export default authSlice.reducer;
