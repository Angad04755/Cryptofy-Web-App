import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../redux/slices/AuthSlice"
import BookmarkReducer from "../redux/slices/BookmarkSlice";
import LivePricesReducer from "../redux/slices/livePriceSlice";
export const store = configureStore({
    reducer: {
        auth: AuthReducer,
        bookmark: BookmarkReducer,
        livePrices: LivePricesReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;