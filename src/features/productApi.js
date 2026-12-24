import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import { API_URL } from '../api';

export const productsApi = createApi({
    reducerPath: "productsApi",
    baseQuery: fetchBaseQuery({baseUrl: API_URL || "/"}),
    endpoints: (builder)=>({
        getAllProducts: builder.query({
            query:()=> "api/v1/menu_items",
        }),
    }),
});
export const {useGetAllProductsQuery} = productsApi;