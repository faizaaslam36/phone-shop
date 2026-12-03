import { createSlice } from "@reduxjs/toolkit";

// DEMO AUTH: koi server/backend nahi hai, is liye accounts sirf is browser ke
// localStorage mein save hote hain. Asli website mein password kabhi aise save
// nahi hota (server par hash hota hai). Client ko dikhane ke liye theek hai.
const initialState = {
  users: [], // saare bane hue accounts: [{ name, email, password }]
  currentUser: null, // logged in user: { name, email } ya null
  error: "", // form ke upar dikhane wala error message
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // action.payload = { name, email, password }
    signup(state, action) {
      const { name, email, password } = action.payload;
      const cleanEmail = email.trim().toLowerCase();
      state.error = "";

      // Edge case: ye email pehle se registered hai
      const alreadyExists = state.users.some((user) => user.email === cleanEmail);
      if (alreadyExists) {
        state.error = "An account with this email already exists.";
        return;
      }

      state.users.push({ name: name.trim(), email: cleanEmail, password });
      state.currentUser = { name: name.trim(), email: cleanEmail }; // signup ke baad seedha login
    },

    // action.payload = { email, password }
    login(state, action) {
      const { email, password } = action.payload;
      const cleanEmail = email.trim().toLowerCase();
      state.error = "";

      const foundUser = state.users.find(
        (user) => user.email === cleanEmail && user.password === password,
      );

      if (!foundUser) {
        // Jaan bujh kar ek hi message: batate nahi ke email ghalat hai ya password
        state.error = "Email or password is incorrect.";
        return;
      }

      state.currentUser = { name: foundUser.name, email: foundUser.email };
    },

    logout(state) {
      state.currentUser = null;
    },

    clearAuthError(state) {
      state.error = "";
    },
  },
});

export const { signup, login, logout, clearAuthError } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;