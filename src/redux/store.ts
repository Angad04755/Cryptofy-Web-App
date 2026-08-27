import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../redux/slices/AuthSlice"
import BookmarkReducer from "../redux/slices/BookmarkSlice";
export const store = configureStore({
    reducer: {
        auth: AuthReducer,
        bookmark: BookmarkReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;