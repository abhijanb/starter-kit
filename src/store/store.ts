import { configureStore } from "@reduxjs/toolkit";
import { reducer } from "./reducer";
import { baseApi } from "./baseApi";

export const store = configureStore({
    reducer:reducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;