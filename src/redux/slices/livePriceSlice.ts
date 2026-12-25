import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface BinanceTicker {
  s: string;
  c: string;
  o: string;
}

interface LivePriceState {
  data: BinanceTicker[];
}

const initialState: LivePriceState = {
  data: [],
};

const livePriceSlice = createSlice({
  name: "livePrices",
  initialState,
  reducers: {
    setLivePrices: (
      state,
      action: PayloadAction<BinanceTicker[]>
    ) => {
      state.data = action.payload;
    },
  },
});

export const { setLivePrices } = livePriceSlice.actions;

export default livePriceSlice.reducer;