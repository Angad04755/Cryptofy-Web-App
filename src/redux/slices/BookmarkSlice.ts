import { createSlice } from "@reduxjs/toolkit";
import type { BookMarkCoin } from "../../types/BookMarkCoin";

interface BookMarkCoinType {
    items: BookMarkCoin[];
}

const initialState: BookMarkCoinType = {
    items: JSON.parse(localStorage.getItem("Bookmarked") || "[]"),
}

const BookmarkSlcie = createSlice({
    name: "bookmark",
    initialState,
    reducers: {
        AddCoin: (state, action) => {
            state.items = [action.payload, ...state.items]
        },
        DeleteCoin: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload)
        }
    }

})

export const { AddCoin, DeleteCoin } = BookmarkSlcie.actions;
export default BookmarkSlcie.reducer;