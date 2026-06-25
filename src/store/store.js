import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "../features/ProductSlice";
import cartReducer from "../features/CartSlice";
import wishlistReducer from "../features/WishlistSlice";
export const store = configureStore({
  reducer: {
    productApi: productApi.reducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
