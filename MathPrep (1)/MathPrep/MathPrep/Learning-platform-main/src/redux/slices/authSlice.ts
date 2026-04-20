import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;
  resetToken: string | null;
}

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  resetToken: sessionStorage.getItem("resetToken"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      localStorage.setItem("token", action.payload);
    },
    clearToken(state) {
      state.token = null;
      localStorage.removeItem("token");
    },
    setResetToken(state, action: PayloadAction<string>) {
      state.resetToken = action.payload;
      sessionStorage.setItem("resetToken", action.payload);
    },
    clearResetToken(state) {
      state.resetToken = null;
      sessionStorage.removeItem("resetToken");
    },
  },
});

export const { setToken, clearToken, setResetToken, clearResetToken } = authSlice.actions;
export default authSlice.reducer;
