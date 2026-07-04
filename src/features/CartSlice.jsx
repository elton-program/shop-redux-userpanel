import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  cart: [],
  guestMod: true,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setGuestMod: (state, action) => {
      state.guestMod = action.payload;
    },
    addToCart: (state, action) => {
      const findProduct = state.cart.find(
        (item) => item.id === action.payload.id,
      );
      if (findProduct) {
        findProduct.count += 1;
      } else {
        state.cart.push({
          ...action.payload,
          count: 1,
        });
      }
    },
    incrementCount: (state, action) => {
      const product = state.cart.find((item) => item.id === action.payload);
      if (product) {
        product.count += 1;
      }
    },
    decrementCount: (state, action) => {
      const item = state.cart.find((product) => product.id === action.payload);
      if (item) {
        item.count -= 1;
        if (item.count === 0) {
          state.cart = state.cart.filter(
            (product) => product.id !== action.payload,
          );
        }
      }
    },
    CartMinus: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    AllCartMinus: (state) => {
      state.cart = [];
    }
  },
});
export const { addToCart, incrementCount, decrementCount, CartMinus , setGuestMod, AllCartMinus } =
  cartSlice.actions;
export default cartSlice.reducer;
