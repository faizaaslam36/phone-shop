import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ids: [], // sirf saved products ki ids: [1, 7, 9]
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Toggle = hai to nikal do, nahi hai to daal do (heart on/off)
    toggleWishlist(state, action) {
      const id = action.payload;

      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((savedId) => savedId !== id);
      } else {
        state.ids.push(id);
      }
    },

    clearWishlist(state) {
      state.ids = [];
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;

export const selectWishlistIds = (state) => state.wishlist.ids;

export default wishlistSlice.reducer;