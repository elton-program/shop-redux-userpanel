import { configureStore } from '@reduxjs/toolkit';
import { productApi } from '../features/ProductSlice';
import cartReducer from "../features/CartSlice";
export const store = configureStore({
  reducer: {
    productApi: productApi.reducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
