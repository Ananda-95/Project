import { createSlice } from "@reduxjs/toolkit";
import type {  PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "./authTypes";

// 🔒 Hardcoded users
const users = [
  { username: "admin", password: "1234" },
  { username: "user", password: "1234" },
];

// 📦 Load from localStorage
const storedUser = localStorage.getItem("user");

const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  isAuthenticated: !!storedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ username: string; password: string }>
    ) => {
      const foundUser = users.find(
        (u) =>
          u.username === action.payload.username &&
          u.password === action.payload.password
      );

      if (foundUser) {
        state.user = foundUser.username;
        state.isAuthenticated = true;

        localStorage.setItem("user", JSON.stringify(foundUser.username));
      } else {
        alert("Invalid credentials");
      }
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
