import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import toastReducer from "../features/toast/toastSlice";
import authReducer from "../features/auth/authSlice";
import { loadState, saveState } from "./storage";

// STORE = poore app ka ek hi "almari" jahan shared data rakha jata hai.
// Har slice ka apna draw (state.cart, state.wishlist ...) hota hai.
const saved = loadState();
const preloadedState = saved
  ? { cart: saved.cart, wishlist: saved.wishlist, auth: saved.auth }
  : undefined;

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    toast: toastReducer,
    auth: authReducer,
  },
  // Start par localStorage ka saved data store mein daal do
  // (sirf wo keys jo ab bhi maujood hain, purani keys ignore)
  preloadedState: preloadedState,
});

// Store mein jab bhi koi change aaye, cart/wishlist/auth save kar do.
// (toast save nahi karte, wo sirf thori der ka message hai)
store.subscribe(() => {
  const state = store.getState();
  saveState({
    cart: state.cart,
    wishlist: state.wishlist,
    // error message save nahi karte, sirf users aur logged-in user
    auth: { ...state.auth, error: "" },
  });
});