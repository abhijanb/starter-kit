import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { env } from "./env";

export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: fetchBaseQuery({
        baseUrl: env.apiBaseUrl,
    }),
    tagTypes: ["Todo"],
    endpoints: () => ({}),
})