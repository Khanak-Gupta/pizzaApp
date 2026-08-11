import { createSlice } from "@reduxjs/toolkit";

// Load user from localStorage if available
const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

const initialState = {
  user: storedUser || null,
  isAuthenticated: !!storedUser,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(action.payload)
      );
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem("loggedInUser");
    },

    updateUser: (state, action) => {
      state.user = action.payload;

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(action.payload)
      );
    },
  },
});

export const {
  login,
  logout,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;