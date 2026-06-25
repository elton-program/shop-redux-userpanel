import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wishlist: [],
};
const wishSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    wish: (state, action) => {
      const product = action.payload;
      const brmi = state.wishlist.find((item) => item.id === product.id);
      if (brmi) {
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== product.id,
        );
      } else {
        state.wishlist.push(product);
      }
    },
    ochirish: (state, action) => {
      state.wishlist = state.wishlist.filter((item) => item.id !== action.payload);
    },
  },
});
export const { wish, ochirish } = wishSlice.actions;
export default wishSlice.reducer;
