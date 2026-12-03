import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [], // [{ id, text, read }] naye sab se upar
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    addNotification: {
      // prepare = payload banane ki jagah. Reducer "pure" hona chahiye,
      // is liye random id yahan banate hain, reducer ke andar nahi.
      prepare(text) {
        return { payload: { id: nanoid(), text, read: false } };
      },
      reducer(state, action) {
        state.items.unshift(action.payload); // sab se upar
        if (state.items.length > 20) state.items.pop(); // sirf 20 rakho
      },
    },

    markAllAsRead(state) {
      state.items.forEach((item) => {
        item.read = true;
      });
    },

    clearNotifications(state) {
      state.items = [];
    },
  },
});

export const { addNotification, markAllAsRead, clearNotifications } =
  notificationSlice.actions;

export const selectNotifications = (state) => state.notifications.items;

// Bell ke badge ka number
export const selectUnreadCount = (state) =>
  state.notifications.items.filter((item) => !item.read).length;

export default notificationSlice.reducer;