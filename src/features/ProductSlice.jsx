import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/",
  }),
  endpoints: (builder) => ({
    getBanners: builder.query({
      query: () => `banners`,
    }),
    getCategories: builder.query({
      query: () => `categories`,
    }),
    getProducts: builder.query({ 
      query: () => `products`,
    }),
  }),
});
export const {
  useGetProductsQuery,
  useGetBannersQuery,
  useGetCategoriesQuery,
} = productApi;
