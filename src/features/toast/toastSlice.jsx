import { createSlice } from "@reduxjs/toolkit";

// Toast = chhota message jo thori der ke liye aata hai ("Added to bag")
const initialState = {
  message: "",
  // key har naye message par +1 hota hai, taake same message dobara aaye
  // to bhi Toast component ka timer dobara shuru ho jaye
  key: 0,
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast(state, action) {
      state.message = action.payload;
      state.key += 1;
    },
    hideToast(state) {
      state.message = "";
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;

export default toastSlice.reducer;