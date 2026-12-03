import { createSlice } from "@reduxjs/toolkit";

// Cart mein poora product nahi, sirf { id, color, quantity } rakhte hain.
// Title/price/image hum PRODUCTS data se nikalte hain.
// Ek hi phone ke do alag colors cart mein ALAG lines hoti hain.
const initialState = {
  items: [], // misal: [{ id: 1, color: "#c5b39c", quantity: 2 }]
};

// "Ye wohi line hai?" => id bhi same aur color bhi same.
// (purane saved data mein color nahi hota, isliye ?? "")
const isSameLine = (item, id, color) =>
  item.id === id && (item.color ?? "") === color;

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // action.payload = { id, color }
    addToCart(state, action) {
      const { id, color = "" } = action.payload;
      const existingItem = state.items.find((item) => isSameLine(item, id, color));

      if (existingItem) {
        existingItem.quantity += 1; // wohi product + wohi color => quantity badhao
      } else {
        state.items.push({ id, color, quantity: 1 }); // warna nayi line
      }
    },

    increaseQuantity(state, action) {
      const { id, color = "" } = action.payload;
      const item = state.items.find((item) => isSameLine(item, id, color));
      if (item) item.quantity += 1;
    },

    decreaseQuantity(state, action) {
      const { id, color = "" } = action.payload;
      const item = state.items.find((item) => isSameLine(item, id, color));
      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // quantity 1 thi aur minus dabaya => line cart se nikal do
        state.items = state.items.filter((i) => !isSameLine(i, id, color));
      }
    },

    removeFromCart(state, action) {
      const { id, color = "" } = action.payload;
      state.items = state.items.filter((item) => !isSameLine(item, id, color));
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

// Navbar badge: sab lines ki quantity ka total
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export default cartSlice.reducer;